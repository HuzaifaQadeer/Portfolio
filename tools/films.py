"""Every film on the site in two sizes and two formats, small enough to start at once on a slow line.
   python tools/films.py <folder with the originals> [name ...]
   Originals keep their place under that folder (films/cannae.mp4 ...); the results go to public/.
   -480 / -720: H.264, plays everywhere.  -480-av1 / -720-av1: about half as heavy again, for browsers that know AV1.
   components/filmSource.ts picks one."""
import subprocess, sys, os, json
from concurrent.futures import ThreadPoolExecutor
SRC, only = sys.argv[1], sys.argv[2:]
LOW = getattr(subprocess, 'BELOW_NORMAL_PRIORITY_CLASS', 0)
SILENT = {'cannae-loop', 'admin-panel'}
def run(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True, creationflags=LOW)
def one(rel):
    src, base = os.path.join(SRC, rel), os.path.join('public', rel[:-4]); name = os.path.basename(base)
    q = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'json', src], capture_output=True, text=True).stdout)['streams'][0]; w, h, r = q['width'], q['height'], q['r_frame_rate']
    fps = round(eval(r)); sound = ['-an'] if name in SILENT else ['-c:a', 'aac', '-b:a', '56k', '-ac', '2']
    for tag, short, crf, rate, acrf, arate in (('480', 480 if w > h else 360, 28, 420, 40, 260), ('720', 720 if w > h else 592, 27, 950, 38, 600)):
        size = f'scale=-2:{min(short, h)}:flags=lanczos' if w > h else f'scale={min(short, w)}:-2:flags=lanczos'
        both = ['-vf', size, '-pix_fmt', 'yuv420p', *sound, '-movflags', '+faststart', '-map_metadata', '-1']
        run('-i', src, '-c:v', 'libx264', '-preset', 'slower', '-crf', crf, '-maxrate', f'{rate}k', '-bufsize', f'{rate * 2}k', '-g', fps * 4, *both, f'{base}-{tag}.mp4')
        # now and then this encoder falls over with several threads: then once more at a coarser setting. And it has to be clearly lighter than H.264, or it is no use
        for more in (0, 8, 14):
            av1 = lambda *how: run('-i', src, '-c:v', 'libaom-av1', '-cpu-used', 4, *how, '-crf', acrf + more, '-b:v', f'{arate}k', '-maxrate', f'{arate * 3 // 2}k', '-bufsize', f'{arate * 2}k', '-g', fps * 4, *both, f'{base}-{tag}-av1.mp4')
            try: av1('-row-mt', 1, '-threads', 4, '-tiles', '2x1')
            except subprocess.CalledProcessError: av1('-row-mt', 1, '-threads', 4, '-cpu-used', 6)
            if os.path.getsize(f'{base}-{tag}-av1.mp4') < .85 * os.path.getsize(f'{base}-{tag}.mp4'): break
    print(rel, ' '.join(f'{t}:{os.path.getsize(f"{base}-{t}.mp4") / 1e6:.2f}' for t in ('480', '480-av1', '720', '720-av1')), 'MB, was', f'{os.path.getsize(src) / 1e6:.2f}', flush=True)
if __name__ == '__main__':
    R = [os.path.relpath(os.path.join(d, f), SRC) for d, _, fs in os.walk(SRC) for f in fs if f.endswith('.mp4') and (not only or f[:-4] in only)]
    with ThreadPoolExecutor(3) as E: list(E.map(one, R))
