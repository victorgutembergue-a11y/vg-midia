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


## PADRÃO 3.0 (aprovado pelo Victor em 14/12/2026) — vale acima de tudo neste arquivo
Exemplo de referência: `exemplos_padrao3/exemplo_ceia.mp4` e o código `exemplos_padrao3/Meio.tsx` (cenas Ceia e Janeiro) + `exemplos_padrao3/trilha_meio.py`. Copie Meio.tsx para src/ do projeto e use os componentes (T, Out, Count, Src, Shell) como base.
1. **Visual:** o dos reels do perfil (Background, Header com barra de progresso, Sweep, EndCard) — fundo escuro, números grandes, gráficos que se montam. 30 a 40 segundos. Conteúdo descido ~170 px (não deixar a metade de baixo vazia); nada importante abaixo de y=1500.
2. **Tempo de leitura:** cada frase entra (fade + leve subida, 12 quadros) e FICA PARADA. Tempo na tela ≥ 1 s a cada 3 palavras + 2 s (na prática 5 a 9 s por cena). Uma frase + um número por cena; detalhes vão para a legenda. Nunca texto palavra por palavra, nunca frase saindo antes de dar para ler duas vezes.
3. **Movimento em volta do texto:** números contando, barras, anéis de %, cartões entrando, zoom leve contínuo. Sem glitch, partículas e efeitos pesados (no máximo 1 momento de impacto por reel).
4. **Tom descontraído:** gancho com pergunta ou provocação ("Chuta aí nos comentários"), uma tirada de humor de empresário no meio, "DICA DE EMPRESÁRIO" no fim. Nunca citar nem mostrar a loja SKG.
5. **Fechamento:** pedido simples — "Marca quem…" ou "Manda pra quem…".
6. **Temas:** atuais e que mexem no bolso; nota ≥ 18/25 (bolso, até 72 h, número surpreendente, gera opinião, imagem forte). Números conferidos em fonte oficial ou imprensa séria, fonte pequena na tela (y≈1480).
7. **Trilha:** composta por código, leve e com groove (sinos, piano elétrico, marimba, lo-fi, house leve), estilo diferente entre os 2 reels do dia; efeitos sonoros nos momentos de entrada (pop, tick no contador, ding, caixa registradora, whoosh nas trocas).
8. **Revisão:** confira quadros de cada cena com remotion still e a ferramenta Read; depois do render, procure quadros com defeito; se houver, renderize de novo com --concurrency=1 --gl=swangle.
9. Capa: JPEG de um quadro do gancho (ex.: 2,5 s) como `HHhMM_reel_capa.jpg`. Exportação: libx264 crf 21, aac 160k, +faststart.
