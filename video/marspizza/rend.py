# rend.py vorschau <nr,nr..> <stellen> <prozent> | film <start> <ende> (Bildnummern) -> /dev/shm/fr/f_00000.png
import sys, os, time; sys.path.insert(0, '.')
import szenen as Q; from kit import *; B = Q.B
FPS = 30
def einst(pro, spp, th):
    S = B.S; S.render.engine = 'CYCLES'; y = S.cycles; y.samples = spp; y.use_adaptive_sampling = False; y.use_denoising = True; y.denoiser = 'OPENIMAGEDENOISE'; y.denoising_quality = 'FAST'; y.denoising_prefilter = 'FAST'; y.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    y.max_bounces = 4; y.diffuse_bounces = 1; y.glossy_bounces = 2; y.transmission_bounces = 2; y.transparent_max_bounces = 6; y.caustics_reflective = y.caustics_refractive = False; y.sample_clamp_indirect = 3; y.sample_clamp_direct = 12; y.use_light_tree = False; y.seed = 3
    r = S.render; r.resolution_x = 720; r.resolution_y = 1280; r.resolution_percentage = pro; r.threads_mode = 'FIXED'; r.threads = th; r.use_persistent_data = True; r.fps = FPS; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 96
    S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .35
def bau(i):
    reset(); L_ = Q.L; L_.LICHT.clear(); B.S = Q.S = C.scene; cam = D.cameras.new('c'); cam.clip_end = 400; co = link(D.objects.new('c', cam)); C.scene.camera = co; Q.A = Q.SHOTS[i][0]; return Q.SHOTS[i][2]()
Q.S = None
if __name__ == '__main__':
    if sys.argv[1] == 'vorschau':
        import traceback
        for i in map(int, sys.argv[2].split(',')):
            try:
                a, b, fn = Q.SHOTS[i]; f = bau(i); einst(int(sys.argv[4]), 4, int(sys.argv[5]))
                for j, k in enumerate(map(float, sys.argv[3].split(','))): t0 = time.time(); f(k * (b - a), k); C.scene.render.filepath = f'/dev/shm/v/{i:02d}_{j}.jpg'; bpy.ops.render.render(write_still=True); print('OK', i, fn.__name__, round(b - a, 2), round(time.time() - t0, 1), flush=True)
            except Exception: print('FEHLER', i, Q.SHOTS[i][2].__name__, traceback.format_exc()[-500:], flush=True)
    else:
        for i in range(len(Q.SHOTS)):
            if sys.argv[2] != 'alle' and str(i) not in sys.argv[2].split(','): continue
            try: os.mkdir(f'/dev/shm/fr/s{i}')
            except FileExistsError: continue
            a, b, fn = Q.SHOTS[i]; n0, n1 = math.ceil(a * FPS - 1e-6), math.ceil(b * FPS - 1e-6); offen = [n for n in range(n0, n1) if not os.path.exists(f'/dev/shm/fr/f_{n:05d}.jpg')]
            if not offen: continue
            t0 = time.time(); f = bau(i); einst(100, 6, int(sys.argv[3]))
            for n in offen: t = n / FPS - a; f(t, clamp(t / (b - a))); C.scene.render.filepath = '/dev/shm/fr/tmp%d.jpg' % os.getpid(); bpy.ops.render.render(write_still=True); os.rename('/dev/shm/fr/tmp%d.jpg' % os.getpid(), f'/dev/shm/fr/f_{n:05d}.jpg')
            print('FERTIG', i, fn.__name__, len(offen), round((time.time() - t0) / len(offen), 2), flush=True)
