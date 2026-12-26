import json,urllib.request as u,subprocess,hashlib,sys
R='voicevox/voicevox_engine';tag='cpu-ubuntu24.04-0.25.2'
tk=json.load(u.urlopen(f'https://auth.docker.io/token?service=registry.docker.io&scope=repository:{R}:pull'))['token']
A='application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json, application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json'
def m(r): return json.load(u.urlopen(u.Request(f'https://registry-1.docker.io/v2/{R}/manifests/{r}',headers={'Authorization':'Bearer '+tk,'Accept':A})))
x=m(tag)
if 'manifests' in x: x=m([k['digest'] for k in x['manifests'] if k['platform']['architecture']=='amd64'][0])
L=x['layers']; print([(l['size']//1000000) for l in L],flush=True)
for i,l in enumerate([x['config']]+L):
    f=f'l{i}.bin'
    r=subprocess.run(['curl','-sSL','--fail','-m','1500','-H','Authorization: Bearer '+tk,'-o',f,f'https://registry-1.docker.io/v2/{R}/blobs/{l["digest"]}'],capture_output=True,text=True)
    ok=r.returncode==0 and hashlib.file_digest(open(f,'rb'),'sha256').hexdigest()==l['digest'][7:]
    print(i,ok,r.stderr[:200],flush=True)
    if not ok: sys.exit(1)
