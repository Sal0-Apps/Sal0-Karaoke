## 12.8.7 — Acesso ao YouTube

- O canal renova a autorização antes do vencimento em segundo plano. Se a renovação falhar por falta de rede, o Sal0 repete a tentativa e retoma os envios afetados do mesmo canal.
- Downloads tentam acesso público e usam a sessão salva quando necessário. O Sal0 preserva as atualizações de sessão fornecidas pelo YouTube durante o uso.
- O painel aceita cookies em TXT e JSON, mostra o resultado da última consulta e protege a sessão anterior quando a importação falha. Se o Google exigir uma nova autorização ou confirmação humana, o painel avisa.

## 12.8.6 — Legenda em SRT e entrega pelo Telegram

- Em **Legendar vídeo**, marque **Apenas legenda (SRT)** para baixar as legendas sem esperar pela criação de um MP4.
- O grupo configurado no Telegram recebe por padrão o arquivo traduzido e os links de download assim que a tradução termina, mesmo quando o vídeo ainda será criado.
- Se você pedir apenas a legenda e não houver tradução, o grupo recebe o SRT original. Os arquivos ficam disponíveis em Resultados e na Biblioteca.

## 12.8.5 — Personalização e títulos da fila

- No modo Rápido, abra a letra-guia antes de Personalizar. As opções de publicação no YouTube, playlists e título ficam dentro de Personalizar.
- Os painéis usam ícones e setas com a mesma cor do tema. Toque no cabeçalho inteiro para abrir ou recolher.
- A fila preserva o título da busca para todos os perfis e identifica links colados sem baixar o vídeo. Se o YouTube demorar, o nome aparece assim que a consulta terminar.

## 12.8.4 — Edição de legendas e fila

- Insira linhas antes ou depois de um verso, ou no ponto atual da reprodução. O editor acompanha a barra de tempo do vídeo ou do áudio.
- Busque versos mesmo sem acentos. A lista carrega os campos próximos da tela e preserva as alterações ao rolar. As linhas que mudam de posição conservam os tempos originais das palavras.
- Recolha a fila, o resultado da criação e os Resultados da Biblioteca. Cada perfil guarda suas escolhas neste navegador.
- Remova um item da fila, inclusive um concluído, mantendo os vídeos da Biblioteca. Em processamento, a remoção ocorre ao terminar. Use Legendas em Resultados para revisar projetos preservados.

## 12.8.3 — Interface e movimento

- Ajusta o enquadramento do microfone, anima o ícone de legendas no modo ativo e melhora o contraste dos botões e a busca no celular.
- Mantém os cartões transparentes com desfoque concentrado no cabeçalho e na navegação.
- Ajusta as ondas para telas em pé e pausa efeitos fora da área visível.

## 12.8.2 — Menor consumo em repouso

- Libera o Whisper, o VAD e buffers ao concluir, falhar ou pausar uma execução.
- Carrega o runtime de transcrição sob demanda e usa espera passiva das threads numéricas.
- A fila vazia espera novos pedidos por evento; preserva os caches individuais no disco.

## 12.8.1 — Avisos independentes do YouTube

- A escolha de receber apenas a publicação no YouTube funciona mesmo quando
  o texto de conclusão e o anexo do resultado estão desligados.
- A fila desativa a edição quando o vídeo e seu projeto já foram excluídos.
- Mantém as novidades 12.8.0 e os clientes nativos existentes.

## 12.8.0 — Projetos por resultado e mensagens editáveis

- Telegram: escolhas independentes para Rápido, Detalhado e Só legendar, com
  textos padrão personalizáveis em menus que começam fechados. Avisos de etapa,
  conclusão, anexos, links e publicação respeitam a preferência de cada destino.
- Resultados: Editar restaura a origem, letra, tempos, fundo e ajustes do vídeo;
  criar outra fila ou limpar a lista preserva o projeto individual até excluir
  o resultado. A opção vem ativada e pode ser alterada em Ajustes.
- Vídeos antigos dependem de o cache original ainda existir. Um vídeo já
  renderizado não é apresentado como substituto da mídia original perdida.
- Atualização da web e servidor; clientes Android e Windows permanecem iguais.

## 12.7.16 — Confirmação da fila durante a preparação

- A interface acompanha automaticamente a inclusão enquanto o servidor prepara
  os arquivos, sem interromper links após 20 segundos ou reenviar um pedido ativo.
- Tentativas simultâneas com o mesmo identificador compartilham a preparação;
  só uma confirmação persistida na fila libera a tela de criação.
- A consulta de preparação dispensa o bloqueio da fila, e as verificações remotas
  de playlists adicionais ficam na etapa de publicação do YouTube.
- Revisões explícitas e fundos de legenda não aguardam a recuperação do cache legado.
- Atualização do servidor e da interface web, sem alterações nos APKs.

## 12.7.15 — Playlist por vídeo para o administrador

- O administrador pode escolher uma única playlist diferente da padrão nos modos
  Rápido e Detalhado, sem acrescentar automaticamente a playlist do perfil.
- A escolha é mantida ao atualizar opções e rever uma execução; uma nova criação
  volta ao padrão. Playlists adicionais continuam sendo escolhas explícitas.
- A API e o envio continuam restringindo contas comuns à playlist atribuída.
- Atualização do servidor, sem alterações nos APKs.

## 12.7.14 — Ajuste visual

- Remove os quadros extras de prévia do palco e resumo da biblioteca. Mantém os ícones estilizados nos controles existentes.
- Atualização web, sem alterações nos APKs.

## 12.7.13 — Componentes completos da referência visual

- Corrige alinhamento de ícones, textos e ilustrações em telas estreitas.
- Integra TVs com salto, ondas de voz, palco de legenda, indicadores circulares,
  programação e atividade aos controles e dados reais de cada aplicativo.
- Completa os temas com fundo sólido, imagem própria e restauração da aparência.
- Mantém Tema antigo, modos nativos, movimento opcional e fundo estável ao rolar.
- Atualização web; sem mudanças nos APKs ou no processamento.

## 12.7.12 — Animações e ícones da referência aprovada

- Restauradas as quatro ondas SVG com a mesma deformação contínua e iluminação do HTML de exemplo.
- Ícones vetoriais da galeria nos controles e na identidade do app; equalizador, ondas de voz, órbita, salto e radar conforme cada aplicativo.
- Controle de movimento mostra a preferência efetiva e permite ativação manual mesmo quando o aparelho sugere movimento reduzido.
- Fundo com altura estável durante a rolagem; gráficos decorativos não recriam o conteúdo nem alteram os dados de tarefas.
- Modos claro/escuro e Tema antigo preservados. Atualização da interface web, recebida pelos clientes atuais.

## 12.7.11 — Conexão discreta e fundo estável

- Verificações de rede em segundo plano, sem mostrar a barra de progresso nem redimensionar uma página já aberta.
- Mantém o servidor atual enquanto responde; troca de rota somente quando necessária. Recarregar manualmente continua disponível.
- Falhas de navegação usam nova verificação com intervalo, sem forçar recargas sucessivas de uma página saudável.
- Camada de fundo visível e separada do conteúdo, com animação do Voz preservada.

## 12.7.10 — Correções somente na web

- Um único botão **Temas**, com texto visível, tamanho consistente e modos claro/escuro dentro do menu.
- Fundo em camadas estáveis, com movimento alternado contínuo e SVG sem deformação por quadro, reduzindo repinturas no WebView.
- Tema antigo, transparência, escolha de cores e preferência de movimento preservados.
- Nenhuma alteração ou nova compilação de APK.

## Aparência Sal0: vidro e movimento contínuo

- Temas Cristal, Aurora e Wall, com modos claro e escuro e transparência ajustável.
- **Tema antigo** no menu Temas, preservando os estilos originais do aplicativo.
- Fundo com ondas fluidas que mantém tamanho e continuidade durante a rolagem.
- Pausa das ondas em abas ocultas, no tema antigo e com movimento reduzido.
- Proteções de tema nativo no navegador; WebViews Android atualizados quando disponíveis.
- Download do mesmo modelo de alinhamento pelo endpoint regional HTTPS do próprio bucket da Meta, contornando o certificado vencido do endereço anterior sem desativar a verificação TLS.

# 12.7.8

- Corrigido o descarte da guia inteira quando apenas um verso não recebia confirmação. Versos confirmados continuam usando o texto e os tempos medidos; reconhecimento bruto é mantido somente nos trechos ainda incertos ou não cobertos.
- Busca em janelas independentes e limitadas para finais não reconhecidos e versos após pausas longas. As estimativas escolhem onde analisar o áudio; nenhum tempo é preenchido por interpolação.
- Versos incertos também podem ser recuperados quando Whisper e MMS concordam no contexto local. Finais recebem novas análises de áudio com contexto, sem aceitar um encaixe no instrumental distante.
- Validação de ordem entre palavras e versos impede que uma repetição volte ao refrão anterior ou que um refinamento coloque a última palavra antes da precedente.
- Palavras confirmadas na gravação original são preservadas quando a voz separada atenua seus finais. Trechos confirmados não passam novamente por correção lexical ou redução de repetições.
- SRT e Legendar vídeo seguem diretamente da transcrição para revisão manual, geração e tradução, sem a conferência acústica adicional do karaokê. A regra vale para transcrições novas e retomadas.
- O resumo distingue a cobertura da guia dos versos e palavras ainda dependentes do reconhecimento. Cache automático atualizado ao refazer, preservando mídias, reconhecimento bruto, revisões manuais, animações e integrações da 12.7.7.
- Novos testes de finais de verso, guia parcial, refrões, janelas após pausas e canto real. [Detalhes, validação e limites](docs/ATUALIZACAO_12_7_8.md).

# 12.7.7

- Restaurada a base de processamento da **12.7.5**, conforme solicitado. As alterações de duração da 12.7.6 não fazem parte desta revisão; o corte informado foi associado a uma queda de energia. A tentativa posterior não publicada foi descartada.
- Corrigido o apagão na troca dos versos: a frase permanece legível desde o primeiro frame, sem o fade de opacidade que fazia a próxima linha sumir ao virar a linha ativa. Mantidos texto, tempos e posições.
- Animações: varredura clássica, suave, pulso luminoso, contorno colorido e preenchimento instantâneo. Os novos efeitos seguem os mesmos tempos medidos, sem mudar a transcrição.
- Instrumental: texto clássico, barra, três pontos de progresso e contagem em destaque. Aviso personalizável, tamanho entre 60% e 150% e contagem de 0 a 5 segundos; 0 desativa os números sem esconder a prévia.
- Fonte CJK para o nome da artista no título de abertura, evitando os quadrados observados no exemplo de Bonnie & Clyde. Configurações anteriores continuam compatíveis. [Validação e limites](docs/ATUALIZACAO_12_7_7.md).

# 12.7.6

- Quando a faixa de vídeo original termina antes do áudio, o fundo mantém o último quadro até o fim da música. Essa extensão acontece antes de desenhar as legendas, permitindo que os últimos versos continuem avançando.
- Áudio extraído, stems do Demucs e backing vocals passam a ter a duração conferida antes do reaproveitamento. Cache parcial é refeito, preservando a origem, a letra guia e as revisões manuais.
- O vídeo final só substitui o arquivo anterior depois de conferir as faixas de áudio e vídeo, incluindo os três segundos da capa. Arquivos temporários incompletos não viram resultados publicados, mesmo se o FFmpeg encerrar sem erro.
- Vídeos SRT mantêm o fim da imagem quando a faixa de áudio termina antes. A checagem de duração acontece antes da substituição do resultado.
- Downloads do YouTube não pulam fragmentos indisponíveis. Quando há duração nos metadados, ela é comparada ao arquivo recebido; falhas e cancelamentos limpam a entrada parcial, mantendo guia e fundo.
- Regressões com FFmpeg real cobrem fim antecipado de vídeo e áudio, legenda tardia, recuperação do cache e proteção de resultados anteriores. [Detalhes e limites](docs/ATUALIZACAO_12_7_6.md).

# 12.7.5

- Links e configurações sem arquivos passam a usar formulário simples. Uploads continuam com envio multipart e confirmação pelo mesmo identificador, sem duplicar tarefas nas tentativas.
- Novas origens entram no cache privado da tarefa sem esperar a recuperação ou a cópia do cache legado. O download acontece no worker após a confirmação persistente da fila. Use **Refazer** para reaproveitar uma execução anterior.
- Falhas HTTP, respostas sem confirmação e tempo esgotado deixam de aparecer como a mesma queda de conexão. As escolhas e o identificador da tentativa ficam disponíveis para repetir o envio.
- Os registros mostram a chegada de cada pedido antes da leitura do formulário, a preparação, a confirmação e o status HTTP, sem incluir sessão, endereço do vídeo ou letra.
- Testes em navegador real e servidor HTTP cobrem primeira música em fila vazia, primeira após excluir a fila, cache ocupado, guia com repetições e nova tentativa sem duplicação. [Detalhes e limites](docs/ATUALIZACAO_12_7_5.md).

# 12.7.4

- A letra completa passa a ser alvo do alinhamento de áudio/texto do Whisper escolhido. Recupera palavras e versos omitidos, mantendo cada ocorrência dos refrões, com tempos medidos nesta gravação.
- Correspondência por sequência mínima de edições evita confundir refrões parcialmente reconhecidos. Janelas com contexto preservam a ordem; horários de LRC continuam ignorados.
- O CTC refina tempos dentro dos versos confirmados, sem eliminar texto porque um detector de fala não identificou canto. Isso corrige omissões de refrões e frases presas sobre pausas instrumentais.
- Os avisos de instrumental consultam também a atividade acústica de fonemas perto dos versos confirmados. Notas longas que o detector de fala não percebe deixam de interromper o refrão; o verso permanece visível até a cauda vocal, preservando pausas reais.
- Guias incompatíveis, incompletas ou sem confirmação mantêm o caminho de reconhecimento. Revisões manuais continuam prioritárias. Cache separado, cancelamento e reconstrução das legendas e vídeos derivados ao refazer.
- Corrigido o endereço de download do modelo large-v3-turbo da DeepDML para o checkpoint CTranslate2 publicado com sufixo `-ct2`; instalações que já possuem o modelo continuam usando o cache local.
- Novos testes de omissão de verso inteiro, refrões, VAD sem canto detectado, silêncio, cache e erros. Validação de canto real ampliada para recuperação de texto e repetição após uma pausa. Atualização somente do servidor; clientes Android e Windows atuais continuam compatíveis.

# 12.7.3

- A Biblioteca permite baixar vídeos do YouTube durante outro processamento. Cada importação tem pasta temporária, arquivo final e progresso próprios, preservando o cache da música em execução. O arquivo só aparece depois da gravação completa; erros de salvamento ficam visíveis.
- A letra-guia conserva o contexto reconhecido entre janelas acústicas, ajudando a conferir palavras dos refrões sem usar os tempos externos da guia.
- Corrigir uma palavra deixa de pular a comparação de repetições e a verificação de palavras sem voz. Remoções continuam exigindo evidência acústica; refrões realmente cantados e casos incertos são preservados.
- Mantidas a apresentação contínua dos versos, as revisões manuais e o modelo Whisper escolhido. Ao usar Refazer, o cache automático de alinhamento e os resultados derivados são recalculados; áudio bruto e revisões permanecem disponíveis.
- Validação local com 639 testes Python, navegador em celular/desktop e ensaio controlado de canto real em CPU. CI ajustado para Ubuntu 24.04 e instalação de dependências pelo servidor oficial do Ubuntu.
- Atualização somente do servidor. Clientes Android e Windows existentes continuam compatíveis. A imagem 12.7.2 permanece disponível para retorno.
- [Detalhes e limites da atualização](docs/ATUALIZACAO_12_7_3.md).

# 12.7.2

- Restaurada a apresentação dos versos da 12.7. Retirado o recorte por palavra/atividade vocal que fez a 12.7.1 piscar e suprimir trechos.
- Removido o filtro estrito que descartava palavras e frases inteiras por falta de correspondência na guia. A revisão manual tem prioridade e não passa por uma nova filtragem ou inferência ao renderizar.
- A guia confere o texto com propostas contextuais. Mudanças lexicais automáticas exigem ganho de probabilidade CTC individual e do conjunto sobre o áudio completo da janela; uma correção não compensa outra que piora a correspondência. Empate, falha ou evidência insuficiente preservam a frase reconhecida. A guia não insere ou remove palavras para forçar uma correspondência.
- Repetições são comparadas pelo áudio, sem usar a quantidade de refrões impressos como mínimo obrigatório. Mantidos modelo Whisper, estilos do administrador, fluxo, integrações e proteções de faturamento.
- Cache acústico e apresentação da 12.7.1 são invalidados ao refazer. Áudio bruto e revisões manuais permanecem. Testes verificam continuidade dos versos, pausas naturais, revisão, substituições aceitas/rejeitadas e renderização real.
- [Detalhes da correção](docs/ATUALIZACAO_12_7_2.md).

# 12.7.1

Política estrita retirada na 12.7.2 após regressões de continuidade e omissões. Notas históricas abaixo.

- Letra-guia estrita: a saída automática usa somente palavras da guia confirmadas na voz. A conferência contextual de palavras e frases parecidas conserva os tempos medidos; trechos incertos são omitidos.
- Letras e prévias deixam de permanecer na introdução, nas pausas internas e no encerramento sem canto. A proteção vale com o aviso instrumental ligado ou desligado e não desloca nem recorta a gravação.
- Guias de outra gravação e repetições sem confirmação não completam versos por adivinhação. Sem guia, o reconhecimento normal continua disponível; editor, cores, animações e opções existentes são preservados.
- Mesmo modelo Whisper selecionado e mesmos componentes locais de alinhamento. Nenhuma integração paga, compra de cota ou ativação de faturamento foi adicionada.
- Testes de guia, evidência vocal, saída e renderização real com FFmpeg passam a integrar a validação. Atualização apenas do servidor, preservando `/data`; a 12.7 continua disponível para retorno.
- Detalhes: [letra-guia estrita](docs/LETRA_GUIA_ESTRITA.md) e [atualização 12.7.1](docs/ATUALIZACAO_12_7_1.md).

# 12.7

- Animação respeita o início acústico da palavra: caracteres não podem acender antes dela; a limpeza não acrescenta antecipação visual e confere vazamentos baixos do instrumental com apoio do detector de voz. Mesma gravação, modelo e divisão por letra-guia.
- Instrumentais usam intervalos das palavras, inclusive pausas dentro de uma estrofe, introdução e encerramento. Contagem se adapta ao espaço disponível e não aparece no final sem próximo canto.
- Novo painel administrativo **Animação e instrumental**: acabamento suave ou clássico, brilho, estilo clássico ou barra de progresso, cor, pausa mínima e duração da contagem. Configuração persistida em `/data/output/karaoke_animation.json`; mudanças invalidam somente os resultados de apresentação correspondentes.
- Publicação automática nos modos Rápido e Avançado distingue painel carregando de opção desmarcada. A playlist configurada define o padrão; desmarcar explicitamente continua impedindo o envio. A fila é gravada antes de extrair a capa ou consultar novamente playlists adicionais; falhas ficam visíveis para retomar a mesma publicação. Títulos automáticos eliminam caracteres recusados pelo YouTube.
- Novos testes de renderização, início de voz, instrumental, permissões administrativas e envio automático, com revisão de interface em desktop/celular. Clientes Android e Windows atuais continuam compatíveis. A versão 12.6.2 permanece disponível para retorno.
- Mantidas as proteções Google: sem ativação de faturamento, compra de cota ou uso de APIs Google pagas como alternativa.

# 12.6.2

- Corrigido o orçamento de threads do Demucs: o runner deixa de usar uma thread por padrão e utiliza os recursos atribuídos ao container. Demucs, Whisper, alinhamento e FFmpeg compartilham a mesma política, com liberação de memória entre etapas e preservação dos modelos e da qualidade.
- Ícones SVG locais substituem emojis e símbolos da interface. Polling serial, atualizações de DOM somente quando há mudanças, preservação das seleções e editor responsivo mantêm o fluxo e o visual existentes.
- Guia e vocabulário respeitam um orçamento combinado de tokens do Whisper. VAD sem palavras confere a faixa completa uma vez; falhas mantêm o modelo escolhido. Preservadas palavras curtas, linha do tempo original, alinhamento acústico e revisões manuais.
- Publicações voltam à fila depois de renovar a autorização do mesmo canal; sessões de transferência expiradas são reiniciadas uma vez, sem reenviar vídeos com ID confirmado. O Telegram administrativo avisa quando é necessário renovar ou reconectar o canal, sem repetir a mesma notificação a cada consulta.
- As credenciais Google do publicador só podem acessar caminhos da YouTube Data API, sem redirecionamentos. APIs Google de tradução/IA são bloqueadas como destino LibreTranslate. Limites de cota interrompem a operação; o aplicativo não ativa faturamento, compra créditos ou utiliza APIs Google pagas como alternativa. A configuração de faturamento da conta e serviços externos não são controladas pelo aplicativo: consulte `docs/GOOGLE_E_YOUTUBE.md`.
- Testes de CPU, Whisper, modelos, cache, autorização, alertas, proteção de serviços Google e navegador adicionados à validação. Clientes Android e Windows atuais permanecem compatíveis; atualização apenas do servidor.

# 12.6.1

- As quebras dos versos da letra guia são reaplicadas depois do alinhamento acústico. Correspondências com bordas confirmadas não podem absorver a primeira palavra do próximo verso; regiões incertas continuam com divisão por frase. Texto, tempos e caracteres alinhados são preservados.
- Frases duplicadas com tempos sobrepostos passam a ser reconhecidas mesmo com pequenas diferenças de relógio. Repetições em momentos distintos só são removidas quando a probabilidade CTC da sequência completa prefere a hipótese sem o excesso; confiança média das palavras restantes não basta. Refrões realmente cantados e repetições explícitas da guia são protegidos.
- Salvar a revisão mantém as divisões dos versos e conserva a animação acústica das palavras que não foram alteradas. Mudanças de palavra ou de tempo invalidam as marcações de caracteres correspondentes.
- Cache automático de qualidade e renderização atualizado, mantendo transcrição bruta, áudio e revisões manuais. A versão 12.6 permanece disponível para retorno.
- Testes de divisão, prévia/renderização, cache, erros internos da letra e repetições; ensaio em CPU compara uma frase cantada uma vez com o mesmo áudio efetivamente repetido.

# 12.6

- Preservada a 12.5.1 na imagem versionada, release e branch de backup anterior à mudança de qualidade. Transcrições brutas e revisões manuais permanecem disponíveis.
- Segunda análise acústica em CPU com MMS CTC. A guia pode recuperar palavras incorretas/omitidas em frases com contexto correspondente, mas cada mudança precisa de alinhamento e confiança no áudio. Letras de outra gravação não fornecem versos nem tempos externos.
- Removidos texto no silêncio, caudas sem áudio, palavras fora da duração e duplicações do mesmo evento. Trechos de baixa confiança também consultam detecção de voz. Refrões cantados em momentos distintos são preservados.
- A animação progressiva pode seguir marcações acústicas de caracteres; o destaque por palavra usa entrada mais rápida quando há alinhamento. Acentos, pontuação, espaços e texto são preservados.
- Cache separado, cancelamento, progresso do primeiro download e alinhamento por trechos. Falha em um trecho não descarta os demais; falha no modelo conserva a transcrição e a limpeza, com indicação na interface. Editor lê o resultado exibido antes do reconhecimento bruto, mantendo as revisões manuais acima de ambos.
- Validação com canto real e marcações independentes do JamendoLyrics, ensaio controlado de erro de palavra/tempos e silêncio final, testes de regressão e renderização. O ensaio mede alinhamento, não é uma promessa de redução de erro para todo tipo de gravação. Clientes Android e Windows continuam compatíveis.

# 12.5.1

- Links do YouTube são confirmados na fila antes do download. A transferência ocorre no worker, respeita a ordem e a pausa da fila, mostra andamento e aceita cancelamento; falhas ficam no item, preservando a origem para repetir.
- Confirmação de inclusão pode ser recuperada depois de uma queda de conexão. O identificador é gravado com a tarefa e a repetição, inclusive concorrente, confirma a mesma execução. Consultas de fila e andamento têm prazo para voltar a tentar sem travar a interface.
- Download concluído atualiza o título e o caminho real da mídia no cache da fila; a opção de salvar a origem na Biblioteca foi mantida. Guias e fundos são preservados durante a transferência.
- Web, label Docker e metadados do ZimaOS usam `app-icon-v8.png` com endereço renovado. Removido o PNG duplicado; a URL web antiga serve o único ícone atual para compatibilidade. Compose de exemplo atualizado para 12.5.1. No ZimaOS instalado, salve os dois campos de ícone no Compose para atualizar o painel.
- Mantidos cache da fila, limpeza por perfil, ordem dos pendentes, restauração de ajustes, revisão, playlists, YouTube e Telegram. Atualização do servidor; os clientes Android e Windows atuais continuam compatíveis.

# 12.5

- **Apagar cache da fila** remove os arquivos de trabalho e os itens de toda a fila do perfil, com confirmação. A ação é liberada após esgotar os trabalhos ativos; pendentes e processamento em andamento são protegidos. Resultados permanentes, publicações, prévias da Biblioteca e outras contas permanecem disponíveis, inclusive para administradores.
- Listagem sempre mostra o processamento primeiro, os pendentes na ordem real de execução e os encerrados abaixo. Uma reexecução aparece entre os pendentes, acima dos resultados concluídos. A apresentação preserva a sequência do worker, as posições e os controles de movimentação.
- Falhas ao salvar a limpeza preservam os arquivos; erros de remoção são informados e permitem repetir a ação. Consultas atrasadas não repõem itens já apagados. Mantidas revisão independente, restauração de ajustes, YouTube, Telegram, playlists e painéis recolhidos.
- Verificados limpeza integral por perfil, bloqueio durante processamento e cancelamento, retenção de Biblioteca e prévias, falhas/repetição, caminhos e links simbólicos, ordenação e resposta antiga no navegador. Atualização somente do servidor; Android e Windows atuais continuam compatíveis.

# 12.2.2

- Corrigida a demora ao abrir a fila: a consulta começa logo após autenticar, sem aguardar estado, perfil ou configurações. A listagem verifica a disponibilidade dos arquivos sem carregar a transcrição completa de cada item e faz as leituras fora do bloqueio da fila.
- Rápido e Detalhado restauram os ajustes efetivos da execução selecionada, incluindo letra-guia editável, modelo, visual, áudio, título e opções de publicação. Origem e fundo em cache ficam identificados. Configurações carregadas posteriormente não sobrescrevem os campos da revisão; o Rápido mantém a execução anterior mesmo se o perfil administrativo mudou.
- Editor de legendas abre com indicação de carga, consulta somente os segmentos do item selecionado uma vez e permite editar sem aguardar áudio ou fundo. Prévias atrasadas não substituem outra revisão; a identificação de vídeo é reaproveitada enquanto o arquivo permanece igual.
- Verificados carregamento com consultas atrasadas, restauração dos formulários, alteração da guia, retenção e isolamento do cache, reexecução e navegador em celular e desktop. Mantidos YouTube, Telegram, playlists e botões na própria lista. Atualização somente do servidor; Android e Windows existentes continuam compatíveis.

# 12.2.1

- Edição e reexecução passam para a **Fila de processamento** já existente. Removido o painel separado de execuções. Cada item tem botões compactos com ícones, textos curtos e descrições acessíveis: **Legendas**, **Rápido** e **Detalhado**; Legendar vídeo usa **Ajustes**.
- A lista conserva todos os itens, incluindo concluídos, erros, cancelamentos e versões anteriores. Fim da execução não esconde a fila nem apaga seus itens. Somente uma nova origem aceita após esgotar os pendentes inicia outra fila e substitui os itens do perfil. Revisões e novas inclusões durante o processamento continuam na mesma fila.
- Contagem de pendentes, remoção, ordem e pausa continuam disponíveis. Consultas preservam foco e teclado; não há corte dos itens antigos por limite de exibição. A interface usa uma única consulta da fila, com dados de revisão por item, preservando a resposta original para os clientes que consultam apenas os pendentes.
- Verificação de backend, isolamento de perfis, retenção após término/reinício, troca de fila, lista extensa e navegador em 320, 390, 768 e 1440 px. Mantidos revisão independente, YouTube, Telegram e playlists da 12.2. Atualização somente do servidor.

# 12.2

- O cache mantém **todas as execuções da fila por perfil**, inclusive resultados concluídos, erros, cancelamentos e itens removidos. A conclusão não apaga os arquivos. Uma nova origem, aceita após esgotar a fila, inicia a próxima e libera o cache anterior. Inclusões durante a execução e revisões de itens em cache continuam na mesma fila; Biblioteca, modelos e outras contas são preservados.
- **Execuções desta fila** começa recolhido. Cada item tem edição de legendas com áudio e fundo próprios, salvamento independente e reexecução no Rápido ou Detalhado. Legendar vídeo conserva tradução e permite ajustar o visual por execução. Consultas de andamento preservam texto, foco e teclado; uma revisão não interfere na música ativa.
- Novas execuções reutilizam origem, separação, reconhecimento e correções compatíveis; refazem legendas derivadas e vídeo. A seleção conserva a letra-guia daquele item, revisões manuais e configurações. Pausa/reinício mantém a fila e os checkpoints; pedidos que falham antes da confirmação não descartam a fila anterior.
- Rápido e Detalhado oferecem **Enviar também para outras playlists**, desmarcado em novas criações. A playlist do perfil continua obrigatória e sempre é incluída; as adicionais são validadas no canal e confirmadas uma a uma, com retomada sem duplicar inserções.
- Ao refazer um resultado já publicado, **Substituir o vídeo anterior no YouTube** começa marcado. O envio novo é confirmado com capa, todas as playlists e privacidade antes da remoção do anterior. Falhas preservam o anterior; retomadas aproveitam o envio já realizado. A privacidade anterior é mantida e a mensagem original do Telegram recebe o link corrigido. O YouTube não permite substituir o arquivo mantendo o endereço: o novo vídeo tem outro link e os comentários/estatísticas do antigo não migram.
- Verificação de backend, persistência, isolamento de contas, falhas de aceitação, edição com tempos das palavras, retomadas, playlists e substituição segura, mais interface em celular e desktop. Atualização somente do servidor; clientes Android e Windows existentes continuam compatíveis. Caches já descartados por versões anteriores não podem ser recuperados.

# 12.1

- Todos os painéis de Ajustes começam recolhidos: publicação e downloads do YouTube, modelos, legendagem, tradução, Modo Rápido, Telegram, acesso externo, contas e diagnóstico. Seções internas também começam fechadas. Abertura individual com teclado e toque, títulos claros, resumos de conexão/entrega e botão Recolher todos. Consultas não abrem painéis nem substituem campos em edição; fechar não salva nem descarta valores.
- Quando o YouTube confirma a conclusão do envio, capa, playlist e privacidade, a mensagem original do Telegram recebe **Assistir no YouTube**, preservando a prévia e os downloads locais/externos. Se o upload termina primeiro, o link já acompanha a mensagem inicial. Funciona com resultados automáticos e publicação manual, inclusive após reinício; não reenviamos o vídeo para acrescentar o link.
- Resultados antigos sem mensagem registrada ou mensagens que não podem mais ser editadas recebem uma confirmação com link. Registros por vídeo e destino evitam repetir essa confirmação; destinatários seguem o dono da mídia e os administradores configurados. Tokens não são gravados nesses registros. Falhas de Telegram não transformam uma publicação concluída no YouTube em erro de upload.
- Validação de corridas entre upload e envio, retomada, preservação dos downloads, confirmação final, isolamento de vídeos/bots/contas, acesso por função e painéis nas telas de celular/desktop. Atualização apenas do servidor; os clientes Android e Windows existentes continuam compatíveis.

# 12.0

- Corrigido o painel de legendagem que ficava espremido em uma coluna no desktop. **Legendas dos vídeos** passa a ocupar a largura disponível e começa recolhido, com **Personalizar legendas** em destaque e resumo dos padrões salvos. Ajustes agrupados por aparência, idioma e fundo, prévia de cores/posição e botão de salvamento claro; organização adaptada ao celular e aos temas claro/escuro. Fechar e abrir preserva a edição, sem mudar tarefas já na fila.
- Telegram: avisos e resultados seguem uma fila por bot/destino, preservando a ordem das etapas e evitando rajadas. O processamento local continua independente dos avisos intermediários; a entrega final aguarda as mensagens anteriores antes de liberar o próximo trabalho.
- Respostas são confirmadas pelo conteúdo da API e pelo identificador da mensagem; HTTP 200 sozinho não significa entrega. Limites temporários têm espera e tentativas limitadas; troca oficial de grupo para supergrupo atualiza o Chat ID sem trocar o bot. Reenvio de vídeo reabre o arquivo completo. Timeouts de confirmação não repetem uma escrita automaticamente.
- Formatação enviada por entidades com posições Unicode válidas, mensagens longas divididas dentro do limite e títulos compactos nas legendas dos vídeos. Mantidos um único vídeo compactado e todos os links locais/externos dos SRTs no modo Legendar vídeo; originais permanecem intactos na Biblioteca.
- Em Ajustes → Telegram, **Verificar conexão** consulta bot, destino e permissões sem enviar mensagens. **Enviar mensagem de teste** envia uma única mensagem ao destino salvo e mostra a confirmação ou uma ação para corrigir token, Chat ID, permissões ou conexão do servidor. Configuração salva deixa de ser apresentada como bot ativo sem verificação.
- Painel mostra a última tentativa, a última entrega confirmada e falhas de anexo mesmo quando a mensagem com links chegou. Consultas de status não alteram campos, seleção ou teclado; verificações ficam indisponíveis enquanto há edição não salva ou outra tentativa em curso.
- Configuração gravada de forma atômica, leitura compatível com Chat IDs numéricos antigos e destino pessoal preservado. Respostas e registros de erro não incluem tokens, conteúdo privado de respostas ou URLs de autenticação.
- Testes de fila, concorrência, limites, migração, timeout, Unicode, isolamento entre usuários, APIs e navegador em cinco larguras. Atualização somente do servidor; áudio original do Whisper, YouTube e clientes Android/Windows existentes são preservados.

# 11.4.2

- Corrigida a recuperação automática após falhas temporárias na renovação do Google: consultas de status preservam o prazo da próxima tentativa, sem estendê-lo a cada atualização da tela. O acesso volta a ser renovado ao terminar o intervalo; a verificação manual continua disponível.
- Inclui as correções da 11.4.1 para o erro `Directory not empty`, atualização segura do yt-dlp, consulta de canal/playlists, preservação dos destinos e o botão Atualizar playlists no celular.
- Teste com relógio controlado confirma uma única solicitação durante o intervalo e renovação automática ao expirar, sem perda de autorização. Atualização somente do servidor; clientes Android e Windows existentes são reutilizados.

# 11.4.1

- Corrigido o erro `Directory not empty` ao atualizar o mecanismo de downloads pelo app. A limpeza de pacotes antigos deixa de bloquear a instalação ou transformar uma atualização já aplicada em erro. Falhas persistentes de limpeza são registradas e tentadas novamente depois.
- Cada instalação usa uma pasta temporária exclusiva, sem depender de pastas residuais da tentativa anterior. Troca e restauração usam renomeações; uma falha ao carregar o pacote novo restaura a versão anterior mesmo se a remoção de arquivos não funcionar. Uma troca interrompida antes da instalação pode recuperar a cópia anterior ao carregar o mecanismo.
- Consultas de versão não interferem na troca do mecanismo e permanecem disponíveis durante downloads. Uma nova atualização só pode iniciar depois da finalização da tentativa anterior, evitando apagar seu temporário.
- Testes reproduzem o erro da foto, mudanças de diretório durante a limpeza, resíduos ocupados, repetição, restauração, reinício e preservação de cookies/credenciais. O painel no celular acompanha o término e libera novas tentativas. Verificação do yt-dlp real na imagem de distribuição.
- Corrigido o tratamento de respostas inválidas na consulta de canal e playlists: leituras transitórias têm uma única repetição, respostas e páginas são validadas e erros mantêm formato JSON. Falhas internas retornam um código de diagnóstico; o log registra classe/localização sem conteúdo de respostas, tokens ou chaves. Envios e demais operações de escrita não são repetidos automaticamente.
- **Atualizar playlists** fica junto da seleção dos destinos, sem forçar uma reconexão. Consultas de status são agrupadas para evitar sobreposição; atualizações preservam alterações ainda não salvas do mesmo canal. Falhas não apagam seleções nem confundem uma resposta inválida com lista vazia. Canal, sessão e destinos salvos ficam preservados.
- Atualização somente do servidor. Mantidos a reconexão do canal pelo celular, os aplicativos Android/Windows existentes, o áudio original do Whisper, as letras por item, as legendas e o download de fundos durante tarefas.

# 11.4

- Reconexão do canal no próprio app pelo celular, em rede local ou externa: código do Google para autorizar o servidor sem navegador, aprovação em google.com/device e acompanhamento no painel. Credencial de TVs e dispositivos com entrada limitada configurável uma vez por JSON ou ID/chave; futuras reconexões a reutilizam. Não exige retorno HTTPS, PC ou alteração dos clientes Android/Windows.
- Estado da conexão acompanha a renovação real, identifica autorização revogada/expirada e preserva tokens em falhas temporárias de rede. Verificar e renovar consulta o canal; HTTP 401 permite uma renovação automática e uma única repetição, inclusive preservando o corpo do envio de capa.
- Reconectar o mesmo canal preserva playlists, fila, sessão de upload e ID de vídeo confirmado. Envios pausados por autorização retomam após a conexão; troca para outro canal é bloqueada com envios pendentes. Código pendente e aprovação recebida sobrevivem a reinício ou falha de consulta do canal, sem expor tokens e chaves na interface.
- Downloads têm painel próprio para testar link, importar/colar cookies.txt e remover a sessão. Guia para exportar pelo Firefox Android. Cookies privados são validados, limitados aos domínios YouTube/Google e usados em cópias descartáveis; um download antigo não sobrescreve a sessão recém-renovada. Autorização do canal permanece independente.
- Busca, metadados, músicas e fundos compartilham a mesma sessão. Falhas indicam ação de recuperação; tentativa sem cookies limitada para vídeos públicos. Cancelamento continua propagado. Remover cookies não revoga o canal nem altera playlists.
- Correção da seleção do yt-dlp: arquivos antigos no volume não se sobrepõem a uma imagem mais nova. Atualização preparada sem bloquear downloads durante a instalação; a troca final aguarda operações ativas e restaura a versão anterior se falhar.
- Testes de revogação, 401, rede, consentimento Google, intervalo/expiração, acesso administrativo, retomada sem duplicação, privacidade/rotação de cookies, escolha/atualização do mecanismo e navegador móvel pela URL externa. Campos e teclado preservados durante consultas. Mantidos áudio original do Whisper, SRT, letras por item e download de fundos durante tarefas.

# 11.3

- Restaurado o áudio original como padrão de reconhecimento no Modo Rápido, no Modo Detalhado e nos perfis integrados. O arquivo original segue diretamente para a decodificação do Whisper, sem passar pelo WAV intermediário do Demucs nem pela separação de voz principal. Somente a conversão exigida pelo modelo para PCM float32 mono/16 kHz; sem filtros extras, cortes de silêncio ou VAD no karaokê.
- Backing vocals não substituem mais a fonte selecionada. A separação continua montando o instrumental do vídeo; escolher explicitamente Vocais separados ainda envia os vocais do Demucs ou a voz principal isolada ao Whisper. A conferência com letra-guia e sua segunda análise usam a mesma fonte selecionada e o áudio completo.
- Configurações antigas do Modo Rápido migram uma vez para Áudio original, preservando modelo, visual, fundos e demais escolhas. Novas escolhas explícitas de Vocais separados são mantidas. Perfis personalizados já salvos continuam respeitados. A fonte efetiva aparece nos resumos e no aviso de transcrição.
- Cache de reconhecimento anterior é refeito uma vez; o cache novo continua reutilizável. Mudanças de fonte e versão de preparação invalidam revisão, legenda e vídeo, preservando o original e a separação já realizada. Use Refazer para aplicar a correção a resultados concluídos. Atualização somente do servidor, sem mudanças nos clientes Android ou Windows.

# 11.2

- Corrigido o painel de letra que era removido e recolocado a cada atualização de progresso, fechando o teclado, interrompendo a seleção e deslocando a tela. A posição do painel só muda ao trocar de modo; foco, consulta, texto e resultados permanecem durante o acompanhamento.
- Busca automática limitada a uma tentativa por mídia, com repetição explícita pelo usuário. Validação compartilhada de título, artista e versão na interface e no processamento. Uma resposta sem relação, como NOKIA/Drake para YOASOBI, é descartada na origem e na lista de resultados; sem correspondência, a guia fica vazia e o Whisper continua disponível.
- Busca manual aceita título, artista, trechos e pequenas diferenças de escrita. Tocar para buscar ou editar assume o controle imediatamente, cancela a consulta automática e não espera por um rascunho remoto. Resultados, importações e rascunhos atrasados não substituem a escolha atual. Enter também inicia a busca.
- Padrão Manual do Modo Rápido respeitado, rascunhos de links equivalentes vinculados ao mesmo vídeo e guias automáticas antigas verificadas novamente sem apagar escolhas manuais ou cópias já enfileiradas.
- Testes de identidade de músicas/provedores, resultados vazios, Unicode, versões, migração de rascunhos e navegador móvel com foco, seleção, rolagem, andamento, buscas lentas e respostas fora de ordem. Mantidos SRT, Telegram, fila por mídia e download de fundos durante tarefas. Atualização somente do servidor.

# 11.1

- O modo **Legendar vídeo (SRT)** transcreve a fala com Whisper e sempre gera MP4 com legenda embutida. Vídeos mantêm a imagem original; áudios usam o fundo padrão. Mantém áudio completo, tempos das falas e SRTs independentes, sem animação ou separação de vocais.
- Novos padrões administrativos para cor, fundo, opacidade, tamanho e posição da legenda, e imagem/vídeo/cor de fundo para áudio. A tradução é embutida por padrão quando disponível; a administração pode escolher sempre o idioma original. Cada item copia configurações e fundo ao entrar na fila.
- Telegram entrega um único vídeo compactado com os links locais e externos disponíveis para vídeo completo, SRT original e SRT traduzido na mesma mensagem. Sem anexos SRT separados. Falhas de tradução geram vídeo com a legenda original; falhas de envio preservam os links. Compactação acompanha progresso e cancelamento.
- Letras escolhidas ficam vinculadas à mídia nos modos Rápido e Detalhado. Salvar, limpar ou trocar de mídia não altera textos de tarefas anteriores. Cada item guarda sua própria cópia, inclusive letras escolhidas da busca automática. Em lotes, a guia não é copiada para arquivos diferentes. Respostas atrasadas são ignoradas.
- Vídeos de fundo podem ser baixados durante o processamento, em temporários próprios, com acompanhamento separado e publicação atômica na Biblioteca. Recarregar a lista conserva a seleção do formulário.
- Testes de fila, tradução, Telegram, FFmpeg real, compactação, interface e cinco larguras de tela. Atualização somente do servidor; Android e configurador Windows existentes são reutilizados.

# 11.0

- Whisper passa a definir as palavras, o ritmo e toda a sincronia do karaokê. Letras externas, inclusive LRC, servem apenas como guia; horários, offsets e quebras de verso do provedor são ignorados. Esta política substitui a prioridade de versos sincronizados das versões 10.x.
- A guia orienta o contexto e o vocabulário do modelo. Todas as palavras reconhecidas são comparadas; correspondências confiáveis corrigem grafia e pontuação mantendo os tempos locais. Versos ausentes não são copiados sem reconhecimento da voz.
- Diferenças podem disparar uma segunda análise local do áudio completo. Ela é limitada a uma tentativa e só substitui a primeira quando melhora a correspondência, sem perda relevante de confiança acústica. Contagens de conferência aparecem no andamento; o relatório e o resultado conferido ficam em cache.
- Mantidos áudio completo sem VAD no karaokê, voz principal isolada com backing vocals, precisão máxima do modelo escolhido, frases legíveis, posições estáveis e destaque suave. Salvar uma revisão sem editar seus horários preserva os tempos das palavras.
- Migração invalida legendas, vídeo e revisões antigas baseadas em LRC. Áudio e análises Whisper compatíveis continuam reutilizáveis; a conferência em cache é vinculada à guia, ao áudio e ao modelo. Use **Refazer** para aplicar a mudança a vídeos concluídos.
- Interface e documentação refletem o novo fluxo. Publicação somente do servidor, com testes de fluxo, cache, transcrição, renderização real e navegador; Android e configurador Windows existentes são reutilizados.

# 10.9

- Corrigida a divisão de frases no karaokê gerado apenas pelo Whisper. Os controles de palavras e caracteres passam a organizar linhas visuais, sem cortar versos pela contagem nem deixar “deu” separado de “me”. Pausas, pontuação, início de frase e marcadores de letra-guia orientam as trocas de verso.
- Verso e prévia mantêm posições estáveis em toda a música, inclusive no último verso. A prévia fica mais legível e aparece durante os três segundos da contagem regressiva.
- Corrigida a direção do destaque: texto aguardando o canto em branco, cor escolhida aplicada conforme as palavras são cantadas. Palavras recebem uma transição breve e gradual; sílabas mantêm a varredura pelos tempos locais, respeitando pausas e sem deslocar o texto.
- Letra sincronizada preserva integralmente texto, espaços, pontuação e intervalos do provedor. Apenas os tempos locais animam as palavras. A escolha entre sílabas, palavras e modos estáticos é respeitada também no fluxo do servidor.
- Mudanças visuais invalidam somente legenda e vídeo no checkpoint, preservando áudio, análise Whisper e revisão já salva. Use **Refazer** para aplicar a correção a vídeos concluídos.
- Verificação com FFmpeg/libass real de posições, palavras completas, transição de cor, pausas e letra sincronizada, além dos testes de criação, fila e publicação. Atualização somente do servidor.

# 10.8

- Removida a mensagem fixa de arquivos adicionados acima do andamento. A contagem da fila continua refletindo os itens realmente aguardando.
- **Adicionar à fila** aparece ao lado de **Cancelar**, no progresso e na revisão. A inclusão abre uma tela limpa com os três modos e um aviso compacto sobre o processamento atual. **Voltar ao andamento** retorna sem cancelar a tarefa.
- Carregamento separado enquanto a mídia é preparada e enviada. O andamento só reaparece depois que o servidor confirma todos os itens do envio, incluindo lotes. Se a tarefa anterior já terminou, o próximo item aparece aguardando início, sem exibir o resultado anterior. Respostas sem confirmação válida preservam a seleção e mostram o erro no formulário.
- Atualizações de progresso, término da tarefa, fila e carregamento atrasado do editor de revisão não substituem o formulário nem o estado de envio. Falha parcial conserva somente os arquivos pendentes para a próxima tentativa.
- Corrigido o resumo da música escolhida ao selecionar um arquivo no Modo Rápido. Nova inclusão limpa a seleção anterior e mantém os ajustes do usuário.
- Verificação de navegador para os três modos, respostas atrasadas, falhas parciais, revisão, permissões, fila pausada e cinco larguras de tela. Publicação somente do servidor.

# 10.7

- Auditoria do fluxo de criação, revisão, fila, cache, renderização e interface. Relatório: [AUDIT_FLOW_V10_7.md](AUDIT_FLOW_V10_7.md).
- Letra sincronizada continua sendo a fonte do texto completo e dos intervalos dos versos. Salvar uma revisão sem alterações preserva também os espaços originais. O Whisper fornece apenas os tempos locais da animação; karaokê mantém o áudio completo e a voz principal isolada quando há backing vocals.
- Layout com regiões separadas para verso e prévia também aplicado às legendas comuns. Corrigida a duplicação do primeiro verso na introdução. Sílabas usam varredura; palavras destacam a palavra inteira; linhas/frases ficam estáticas, respeitando a cor escolhida.
- Revisão com campos maiores, áudio original autenticado e navegação que busca o início do verso. Linhas vazias, tempos inválidos e ordem invertida mostram o erro no editor e não liberam uma renderização inválida. A prévia de fundo usa a sessão atual e o vídeo original quando selecionado.
- Envios em lote preservam somente os arquivos pendentes em caso de falha; arquivos já aceitos não são enviados novamente pela repetição do lote. Erros e confirmações ficam na página. A fila é salva com substituição atômica; falha ao salvar uma tarefa não deixa um trabalho oculto em memória.
- Promoção de cache prepara a cópia antes de substituir a anterior, com recuperação após interrupção. Corrigido o fundo de cor sólida para usar preto. Finalização do FFmpeg fecha o pipe e encerra processos em falhas de acompanhamento.
- Cabeçalho menor no celular, Biblioteca sem quebra de palavra, navegação por teclado e controles que refletem a política de letra sincronizada e áudio sem cortes. Configurações antigas são normalizadas.
- Verificação com 244 testes Python, FFmpeg/libass real e testes de navegador para os três modos, revisão, tentativas de novo, YouTube e tamanhos de tela. O workflow de publicação verifica também os modelos reais de backing vocals e Whisper em CPU.
- Publicação somente do servidor. Android e configurador Windows existentes são reutilizados.

# 10.6

- Reverte a mudança visual da 10.5 e restaura a varredura clássica de cor do karaokê. Corrigida a sobreposição entre verso atual e prévia da próxima linha mostrada na foto.
- Letra sincronizada continua fornecendo todas as palavras e os intervalos dos versos. Processamento local aplica quebras visuais, ajuste de fonte quando necessário e regiões separadas para verso/prévia nas posições superior, central e inferior.
- Animação usa somente os tempos locais, ignorando o texto reconhecido. Pausas usam início absoluto de karaokê no libass, sem caracteres invisíveis que desloquem ou cortem a letra.
- Cache invalida a renderização da 10.5, preservando análises de voz compatíveis. Áudio completo, voz principal isolada com backing vocals ativos e ausência de VAD no karaokê permanecem.
- Publicação somente do servidor: Android e configurador Windows existentes são reutilizados.

# 10.5

- Letra sincronizada mantém texto completo e tempos dos versos intactos. Retirados o ajuste dos versos pela voz e o limite artificial de 12 segundos.
- Animação usa somente os intervalos locais de palavras, em ordem, ignorando totalmente o texto reconhecido. A letra inteira fica visível; somente a cor muda, sem espaços invisíveis, cortes ou desaparecimento de palavras.
- Palavras sem tempo local suficiente continuam visíveis. Um cache de animação incompatível não pode substituir o texto original.
- Karaokê envia o áudio completo ao Whisper, sem VAD nem remoção de silêncios: voz principal isolada com backing vocals ativos, PCM float32 e precisão máxima no modelo escolhido. A abertura do título permanece fora da música.
- Resultados antigos são refeitos; análises acústicas compatíveis permanecem reutilizáveis. Servidor Docker, interface e documentação atualizados para 10.5. Android e configurador Windows existentes são reutilizados; só são recompilados quando houver alterações relevantes em seu código.

# 10.4

- Letra sincronizada fornece sempre o texto completo do karaokê quando corresponde ao artista e à música. Divergências de duração ou tempo e a opção de tempos pelo áudio não substituem esse texto pela transcrição do Whisper.
- Animação local preserva todas as palavras do provedor. Quando há incompatibilidade, versos reconhecidos usam tempos medidos na gravação; versos sem reconhecimento suficiente conservam os tempos fornecidos.
- Com backing vocals ativados, o Whisper recebe somente a voz principal isolada, independentemente da opção de áudio original e do volume das vozes de apoio. A mixagem final continua preservando os backing vocals no volume escolhido.
- Cache invalida legendas antigas e análises feitas na fonte vocal incorreta, preservando áudio separado e análises compatíveis. A abertura com título continua fora do relógio da música.

# 10.3

- Corrigida a perda do cache acústico de letras sincronizadas ao refazer um vídeo. Análise bruta e metadados são reaproveitados sem reutilizar checkpoints de outra tarefa; revisão manual não sobrescreve o resultado original do Whisper.
- Preservado o cache após falhas posteriores e incluídos os resultados de análise SRT. O cache só é apagado após uma promoção bem-sucedida; pedidos compatíveis do mesmo vídeo YouTube podem reutilizar o download.
- Identificação da mídia por SHA-256, com migração do cache legado sem repetir a separação desnecessariamente. Mesma letra com mudanças apenas de espaços/quebras de linha não invalida a análise.
- Letra-guia corrige também palavras mal reconhecidas entre duas frases confirmadas, sem inserir versos ausentes ou alterar tempos da voz. Letras sincronizadas aceitas continuam mantendo texto e relógios do provedor.
- Downloads novos buscam os melhores fluxos disponíveis, sem teto de 1080p. Preparação e mixagem em PCM float32; Whisper recebe seu formato exigido de mono/16 kHz com reamostragem de maior precisão e usa precisão máxima no modelo escolhido.
- SRT usa a mídia original diretamente, sem recompressão intermediária MP3. Exportação de áudio dos vídeos em AAC a 320 kbps. Estas escolhas aumentam uso de CPU, memória, disco e tempo, sem garantia de reconhecimento perfeito ou recuperação de detalhes ausentes na fonte.
- Primeira análise após atualizar a versão de preparação/precisão é refeita uma vez. Repetições compatíveis posteriores reutilizam o Whisper. Mantidos abertura fora do relógio da música, animação, backing vocals, revisão, busca, fila, Biblioteca, Telegram, interface responsiva e bloqueio absoluto de publicação dos resultados SRT no YouTube.

# 10.2

- Corrigida a aceitação de letras sincronizadas com introdução ou cortes diferentes da gravação, mesmo quando artista, título e duração total coincidem.
- Após o Whisper, os tempos de vários versos são conferidos contra frases reconhecidas na gravação. Um desvio consistente faz o app usar letra-guia e tempos da voz; os tempos de uma LRC compatível permanecem intactos, com Whisper apenas na animação.
- Preservado o cache de áudio, backing-vocal e transcrição. A primeira repetição após atualizar refaz as legendas e o vídeo para não reutilizar o resultado incorreto.
- Incluídos o diagnóstico no resumo e nos registros, percentual da verificação e um único aviso de início dessa etapa no Telegram.
- Testada a abertura silenciosa de três segundos com FFmpeg real: áudio e legenda continuam usando o relógio do conteúdo e são deslocados juntos no MP4 final.
- Mantidos os recursos dos modos Rápido, Detalhado e SRT, busca, publicação no YouTube, playlists, privacidade Não listado, fundos aleatórios, Biblioteca, fila e Android. Resultados SRT continuam bloqueados no YouTube.

## Atualizações anteriores: 10.1

- Mantido o uso pessoal em rede local ou VPN, com esclarecimento desse cenário no README, Manual, instalação, privacidade e textos jurídicos.
- Atualizados Requests 2.34.2, python-multipart 0.0.32, Jinja2 3.1.6, FastAPI 0.142.2, Starlette 1.7.0, Uvicorn 0.54.0 e Transformers 5.18.0.
- Adaptada a abertura da interface à API atual de templates do Starlette, preservando o layout e as funções.
- Esclarecidas pesquisa, importação e publicação no YouTube, as permissões independentes do conteúdo e da plataforma, OAuth, privacidade Não listado e revogação do acesso ao canal.
- Mantidos todos os recursos de karaokê, SRT, tradução, backing-vocal, letra sincronizada, animação Whisper, fundos aleatórios, fila, Biblioteca, Telegram e Android. Resultados SRT continuam bloqueados no YouTube.
- Avisos de terceiros atualizados sem declarar resolvidas as pendências de licenças de modelos, imagens e redistribuição.
