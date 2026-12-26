import rasterio, numpy as np, os
from rasterio.windows import from_bounds
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_origin
from PIL import Image, ImageEnhance
os.environ['CURL_CA_BUNDLE'] = '/root/.ccr/ca-bundle.crt'
FX, FY = 662676.0, 5238979.0          # Landefeld (UTM 32N)
HALF = 20000.0
S = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/PT/2025/8/S2B_32TPT_20250808_0_L2A/TCI.tif'
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'):
    with rasterio.open('/vsicurl/' + S) as src:
        w = from_bounds(FX - HALF, FY - HALF, FX + HALF, FY + HALF, src.transform)
        a = src.read(window=w, out_shape=(3, 4096, 4096), resampling=Resampling.lanczos, boundless=True, fill_value=0)
    im = Image.fromarray(np.moveaxis(a, 0, -1))
    arr = np.asarray(im).astype(np.float32) / 255
    arr = np.clip(arr, 0, 1) ** .85
    im = Image.fromarray((arr * 255).astype(np.uint8)); im = ImageEnhance.Color(im).enhance(1.12)
    im.save('../gelaende.jpg', quality=90)
    N = 2048
    dst = np.full((N, N), np.nan, np.float32); tr = from_origin(FX - HALF, FY + HALF, 2 * HALF / N, 2 * HALF / N)
    for lon in ('E010', 'E011'):
        u = f'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N47_00_{lon}_00_DEM/Copernicus_DSM_COG_10_N47_00_{lon}_00_DEM.tif'
        with rasterio.open('/vsicurl/' + u) as d:
            tmp = np.full((N, N), np.nan, np.float32)
            reproject(rasterio.band(d, 1), tmp, dst_transform=tr, dst_crs='EPSG:32632', resampling=Resampling.bilinear, dst_nodata=np.nan)
            dst = np.where(np.isnan(dst), tmp, dst)
    print('nan', np.isnan(dst).sum(), 'min', np.nanmin(dst), 'max', np.nanmax(dst), 'feld', dst[N // 2, N // 2])
    dst = np.nan_to_num(dst, nan=float(np.nanmin(dst)))
    dst.astype(np.float32).tofile('../hoehe.bin')
