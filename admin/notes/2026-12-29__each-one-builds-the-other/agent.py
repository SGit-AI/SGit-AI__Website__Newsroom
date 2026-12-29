import zipfile,json,subprocess,sys,tempfile,os
z=zipfile.ZipFile(sys.argv[1]);n=[i for i in z.namelist()];print(n)
h=[i for i in n if i.endswith('push_anywhere.py')][0];d=tempfile.mkdtemp();open(d+'/h.py','wb').write(z.read(h));print(z.read(h)==open('pack/push_anywhere.py','rb').read())
print(subprocess.run(['python3',d+'/h.py'],input=json.dumps({'tool_name':'Bash','tool_input':{'command':'git push origin main'}}),capture_output=True,text=True).stdout[:200])
