flock /tmp/hyperframes.lock node partes/tmp/lienzo.mjs
cd renders/tmp; ffmpeg -loglevel error -y -i cua-c.png -i cua-d.png -filter_complex "[0]split=3[a][b][c];[a]scale=900:-1[a1];[b]scale=320:-1,pad=320:964:0:0:white[b1];[c]crop=820:330:560:680,scale=820:-1[c1];[1]crop=820:330:560:680[d1];[a1][b1]hstack[t];[c1][d1]vstack,pad=820:964[u];[t][u]hstack" cua.png
