import rasterio, numpy as np, sys, os
from rasterio.windows import from_bounds
from rasterio.warp import transform, reproject, Resampling
from PIL import Image
os.environ['CURL_CA_BUNDLE'] = '/root/.ccr/ca-bundle.crt'
S = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/PT/2025/8/S2B_32TPT_20250808_0_L2A/TCI.tif'
lat, lon, half, px = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4])
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'):
  with rasterio.open('/vsicurl/' + S) as src:
    x, y = transform('EPSG:4326', src.crs, [lon], [lat]); x, y = x[0], y[0]
    print('utm', x, y)
    w = from_bounds(x - half, y - half, x + half, y + half, src.transform)
    a = src.read(window=w, out_shape=(3, px, px), resampling=Resampling.lanczos)
    Image.fromarray(np.moveaxis(a, 0, -1)).save(sys.argv[5], quality=93)
