import json
src=json.load(open('i18n-src.json'));D={}
for f in('i18n-1.txt','i18n-2.txt','i18n-3.txt'):
    for l in open(f):
        l=l.rstrip('\n')
        if not l:continue
        k,a,b=l.split('|');D[src[int(k)] if f!='i18n-3.txt' else k]=[a,b]
json.dump(D,open('adm/wm-api/i18n.json','w'),ensure_ascii=False,indent=0);print(len(D))
