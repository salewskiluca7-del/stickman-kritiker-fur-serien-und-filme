import rasterio, numpy as np, os
from rasterio.windows import from_bounds
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_origin
from PIL import Image, ImageEnhance
os.environ['CURL_CA_BUNDLE'] = '/root/.ccr/ca-bundle.crt'
FX, FY = 662676.0, 5238979.0
HALF = 45000.0
S = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/PT/2025/8/S2B_32TPT_20250808_0_L2A/TCI.tif'
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'):
    with rasterio.open('/vsicurl/' + S) as src:
        w = from_bounds(FX - HALF, FY - HALF, FX + HALF, FY + HALF, src.transform)
        a = src.read(window=w, out_shape=(3, 2048, 2048), resampling=Resampling.average, boundless=True, fill_value=0)
    arr = np.moveaxis(a, 0, -1).astype(np.float32) / 255
    leer = arr.sum(-1) < .01
    print('leer', leer.mean())
    arr = np.clip(arr, 0, 1) ** .85
    im = Image.fromarray((arr * 255).astype(np.uint8)); im = ImageEnhance.Color(im).enhance(1.12); im.save('../fern.jpg', quality=88)
    N = 512; dst = np.full((N, N), np.nan, np.float32); tr = from_origin(FX - HALF, FY + HALF, 2 * HALF / N, 2 * HALF / N)
    for la in ('N46', 'N47'):
        for lo in ('E010', 'E011'):
            u = f'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_{la}_00_{lo}_00_DEM/Copernicus_DSM_COG_10_{la}_00_{lo}_00_DEM.tif'
            with rasterio.open('/vsicurl/' + u) as d:
                tmp = np.full((N, N), np.nan, np.float32)
                reproject(rasterio.band(d, 1), tmp, dst_transform=tr, dst_crs='EPSG:32632', resampling=Resampling.average, dst_nodata=np.nan)
                dst = np.where(np.isnan(dst), tmp, dst)
    print('nan', np.isnan(dst).sum(), np.nanmin(dst), np.nanmax(dst))
    np.nan_to_num(dst, nan=float(np.nanmin(dst))).astype(np.float32).tofile('../fern.bin')
