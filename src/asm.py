h=open('src/head.html').read();e=open('src/engine.js').read();l=open('src/layout.js').read();t=open('src/tail.js').read()
html=h+'\n'+e+'\n'+l+'\n'+t+'\n</script>\n</body>\n</html>\n'
open('index.html','w').write(html);print(len(html))
