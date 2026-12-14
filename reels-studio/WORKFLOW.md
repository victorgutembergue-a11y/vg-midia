# Estúdio de Reels — @victorgutembergueoficial

Rotina: **2 reels por dia**, às **12:15 e 20:15** (horário de Brasília), no Instagram e no Facebook.
Cada reel é **criado no dia anterior** e salvo no GitHub (repositório victorgutembergue-a11y/vg-midia, pasta `reels/AAAA-MM-DD/`). Quem publica é o Agente Publicação, pelo Windsor.ai, no horário. Sem pedir aprovação.

## O que cada reel precisa ter
1. **Tema em alta** e ligado ao perfil: economia, impostos, empreendedorismo, varejo e loja física, e-commerce, e carros ou futebol só pelo lado do dinheiro. Pesquise notícias da semana e o que está viralizando. Nunca repita um tema da lista em `reels_log.md`.
2. **Dados conferidos** em fonte oficial (IBGE, Banco Central, Receita Federal, gov.br, imprensa séria). Se for exemplo ilustrativo, escreva isso no vídeo.
3. **Roteiro** com gancho nos primeiros 2 segundos, desenvolvimento curto, um momento de virada e uma frase de impacto.
4. **Animação variada:** não repita o formato do reel anterior. Formatos: rosca, linha no tempo, calculadora ou nota, ranking com contagem regressiva, A contra B, mito ou verdade (carimbo), mapa, linha do tempo de uma história, simulador "e se".
5. **Final fixo:** o componente `EndCard`, com foto do Victor recortada, nome, selo de verificado, @ e botão "+ Seguir". Alterne entre `victor_terno.png` e `victor_preto.png`.
6. **Trilha original** composta por código, sem música comercial, mais efeitos sonoros sincronizados. Varie os estilos (trap/lo-fi, épica, eletrônica dinâmica, piano). Referências: `trilha1.py` (trap), `trilha2.py` (épica) e `trilha3.py` (dinâmica). Os efeitos sonoros ficam em `sfx.py` e `sfx2.py`.
7. **Capa própria**, colocada como **primeiro quadro** do vídeo e salva também como JPG (`..._capa.jpg`), que vai como capa na publicação. O conteúdo da capa deve caber no recorte do grid (y 240 a 1680).
8. **Legenda:** primeira linha repetindo o gancho, explicação curta com os números, pergunta para comentário, "Salve e mande para...", e de 3 a 5 hashtags. Linguagem simples, sem emoji em excesso.

## Identidade visual
Fundo #0A0A0A, dourado #E8B04B, branco #F5F5F5, vermelho #F05252 para perda, fonte Inter. Vídeo em 1080×1920, 30 fps, cerca de 30 segundos.

## Como produzir (projeto Remotion nesta pasta)
```
npm i remotion @remotion/cli @remotion/renderer react react-dom   # na primeira vez
# nova composição em src/<Nome>.tsx, registrada em src/Root.tsx
npx remotion still src/index.ts <Id> out/x.png --frame=N --browser-executable=$(which google-chrome)   # conferir quadros antes de renderizar
npx remotion render src/index.ts <Id> out/v.mp4 --browser-executable=... --concurrency=2 --crf=18
python3 trilhaN.py      # gera trilhaN_mix.wav (música + efeitos)
ffmpeg -i out/v.mp4 -i trilhaN_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4
# capa como primeiro quadro + compressão abaixo de 3,8 MB (limite do upload):
ffmpeg -loop 1 -framerate 30 -t 0.0333 -i capa.png -i final.mp4 -filter_complex "[0:v]scale=1080:1920,format=yuv420p,setsar=1[c];[1:v]setsar=1[m];[c][m]concat=n=2:v=1:a=0[v];[1:a]adelay=33|33[a]" -map "[v]" -map "[a]" -c:v libx264 -b:v 760k -maxrate 900k -bufsize 1800k -tune animation -c:a aac -b:a 112k -movflags +faststart up.mp4
```

## Como entregar (sem computador, sem Business Suite)
1. Salve no repositório, em `reels/AAAA-MM-DD/` (data de publicação): `HHhMM_reel.mp4` (o arquivo final, menor que 3,8 MB, H.264, 9:16) e `HHhMM_reel_capa.jpg` (JPEG 1080×1920).
2. Atualize `reels/AAAA-MM-DD/reels.json`: lista com `{"id":"R1","tipo":"reel","data":"DD/MM/AAAA","hora":"12:15","arquivos":["HHhMM_reel.mp4"],"capa":"HHhMM_reel_capa.jpg","legenda":"..."}`.
3. Faça commit e push. O Agente Publicação publica no horário pelo Windsor.

## Depois de entregar
Anote em `reels_log.md` a data, o horário, o tema, o formato da animação, o estilo da trilha e as fontes usadas.


## PADRÃO 2.0 (pedido do Victor em 14/12) — vale acima das regras antigas deste arquivo

### Duração e ritmo
- **40 a 55 segundos** (nunca menos de 35 nem mais de 60). 30 fps, 1080×1920.
- **Quebra de padrão a cada 2–3 s:** algo muda na tela (corte, zoom, número novo, troca de cor, ícone). Nada parado por mais de 3 s, exceto a frase final.
- Estrutura: **Gancho (0–2 s)** → **Promessa (2–5 s)** → **3 a 5 blocos de conteúdo** (cada um com uma virada ou número) → **Clímax/virada (frase de impacto)** → **CTA curto** → **EndCard** (3 s). Mostre uma barra de progresso ou "capítulos" (1/4, 2/4…) para segurar a retenção.
- **Final em loop:** a última frase deve "encaixar" na primeira (ex.: termina com uma pergunta que o gancho responde), para incentivar rever.

### Animação moderna (Remotion)
Instale também: `npm i @remotion/transitions @remotion/motion-blur @remotion/noise @remotion/shapes @remotion/paths` (mesma versão do remotion).
Use pelo menos 4 destas técnicas por reel, variando entre reels (registre no log quais usou):
- **Tipografia cinética:** palavra por palavra com escala + blur saindo de 8px para 0, palavra-chave em cor de destaque com "marca-texto" animado atrás.
- **Câmera virtual:** zoom lento contínuo (1.00 → 1.06) na cena inteira, "zoom punch" (1.0 → 1.15 em 4 quadros) nos impactos, leve rotação/parallax entre camadas (fundo, cards, texto em profundidades diferentes).
- **Transições variadas** (@remotion/transitions): slide, wipe, flip, zoom-through, whip pan com motion blur (@remotion/motion-blur), glitch RGB de 3 quadros. Nunca a mesma transição duas vezes seguidas.
- **Cards em vidro** (glassmorphism: fundo translúcido + borda 1px + sombra suave), gráficos que se desenham (@remotion/paths: evolvePath), contadores com dígitos rolando, barras/roscas com brilho.
- **Fundos vivos:** gradiente em malha que se move devagar, ruído/grão (@remotion/noise), partículas ou faíscas nos impactos, vinheta.
- **Ícones e objetos desenhados** em SVG (cifrão, cartão, carrinho, gráfico, casa, carro…) com entrada em mola (spring).
- **Legenda dinâmica estilo CapCut** quando houver texto longo: palavra ativa destacada.
- Paleta continua: fundo #0A0A0A, dourado #E8B04B, branco #F5F5F5, vermelho #F05252 (perda), verde #22C55E (ganho), fonte Inter. Pode usar um acento extra por reel (azul elétrico, roxo) para variar.

### Som (trilha + efeitos) — muito mais variado
- **Gênero diferente a cada reel**, em rodízio (registre no log): trap, phonk, house/tech-house, synthwave, drill, future bass, lo-fi hip hop, cinematográfico/épico, piano emocional, funk/brazilian bass (original), afrobeat, rock com guitarra distorcida (sintetizada). Nunca repita o gênero dos 2 reels anteriores.
- Use as trilhas existentes (trilha1 trap, trilha2 épica, trilha3 eletrônica, trilha4 piano lo-fi, trilha5 trap épico) só como base de código: **componha algo novo** em cada reel (andamento, tom, progressão de acordes, timbres diferentes).
- **Drop sincronizado** com a principal revelação (número chocante) e **silêncio de 0,3–0,5 s** antes do drop (corte seco aumenta o impacto).
- **Biblioteca de efeitos** (crie em sfx novos quando faltar): whoosh, swoosh, riser, impacto/boom, bass drop, glitch, caixa registradora, moedas, digitação/teclado, notificação, "ding" de acerto, buzzer de erro, scratch de disco, batida de coração, tique-taque de relógio. Cada mudança na tela tem um som; varie os sons entre reels.
- Ducking da música sob os efeitos, volume médio entre -14 e -12 LUFS, pico máximo -1 dB.

### Copy que gera alcance (texto na tela + legenda)
- **Gancho em 1 frase, na tela já no 1º quadro** (sem animação de entrada longa). Fórmulas: número chocante ("R$ 155 de cada R$ 200…"), contradição ("Vender mais pode te deixar mais pobre"), erro comum ("Você está calculando seu lucro errado"), pergunta com aposta ("Quanto você acha que…?"), segredo/bastidor ("O que a loja não te conta sobre…"). Máximo 9 palavras.
- **Fala com uma pessoa** ("você"), exemplos do dia a dia, números redondos e concretos, frases curtas.
- **Gatilho de compartilhamento explícito** no fim: "Manda pra aquele amigo que…" com uma pessoa específica (sócio, quem vai abrir loja, quem vive no cartão).
- **Gatilho de comentário com escolha fácil:** "Você faria A ou B? Comenta A ou B", ou palavra-chave (CALCULADORA quando o tema for custo de funcionário).
- **Gatilho de salvamento:** ofereça um resumo/checklist no último bloco ("salva pra fazer a conta depois").
- **Legenda:** 1ª linha = gancho reescrito com palavra-chave de busca (o Instagram indexa a legenda), 3 a 6 linhas curtas com o dado e a fonte, pergunta de comentário, chamada de compartilhar, 3 a 5 hashtags específicas.
- Nunca invente números; fonte oficial no canto da tela quando houver dado.

### Qualidade do arquivo (publicação pelo Windsor, sem limite de 3,8 MB)
- Exporte com `-c:v libx264 -crf 20 -preset veryfast -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`, mantendo o arquivo abaixo de 40 MB. Capa continua como primeiro quadro e também como JPEG separado.
- Antes de entregar: confira quadros a cada 2 s com ffmpeg e procure quadros com defeito (comparando cada quadro com os vizinhos). Se aparecer quadro "quebrado" (faixas repetidas), renderize de novo com `--concurrency=1 --gl=swangle`.
