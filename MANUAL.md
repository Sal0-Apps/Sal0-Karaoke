# Manual do Sal0 Karaokê

Este manual descreve os controles disponíveis na distribuição 12.2. Para instalar o servidor, consulte [DEPLOYMENT.md](DEPLOYMENT.md). Para configurar o aparelho, consulte o [guia Android](android/README.md).

O Sal0 Karaokê é destinado a uma instalação pessoal, acessada pela rede local ou por VPN, como ZeroTier. O repositório aberto disponibiliza o código e os pacotes; o projeto não opera um serviço público de processamento nem coleta centralmente as mídias das instalações. Não é necessário expor a porta do app à internet. O processamento principal é local, mas as integrações escolhidas podem se comunicar com serviços externos.

## 1. Primeiro acesso e navegação

1. Abra o endereço do servidor no navegador ou no aplicativo Android.
2. Se ainda não houver contas, crie o administrador. Faça esse primeiro acesso em uma rede restrita.
3. Nas próximas visitas, entre com o usuário e a senha da instalação.
4. Use **Criar** para preparar ou acompanhar trabalhos, **Ajustes** para configurações e **Biblioteca** para arquivos e resultados.
5. No topo, **Manual** abre os tutoriais curtos, o botão de tema alterna claro/escuro e **Sair** encerra a sessão desta interface.

Todos os painéis de **Ajustes** e suas seções expansíveis começam recolhidos. Toque em **Abrir ajustes** para usar um painel e em **Fechar ajustes** para recolhê-lo. **Recolher todos** fecha os painéis e as seções internas. Os campos em edição são preservados; salvar continua sendo uma ação separada. Os resumos de conexão e entrega se atualizam sem abrir os painéis.

O título da página apresenta apenas o nome da aplicação. A versão do servidor aparece no Manual; a versão nativa do Android está em **Configurações do app**. As versões podem ser diferentes: mudanças da interface chegam pelo servidor, enquanto alterações nativas exigem instalar um APK atualizado.

As contas são locais a cada instalação. Não existe uma conta central do projeto nem um serviço do projeto para recuperar senhas. Preserve a conta administradora e backups protegidos do volume.

## 2. Selecionar a fonte

Os três modos aceitam arquivo de áudio/vídeo, link autorizado do YouTube ou original salvo na Biblioteca.

| Entrada | Como usar | Observações |
| --- | --- | --- |
| Arquivo | Toque no seletor ou arraste para a área de envio | Áudio: MP3, WAV, FLAC, M4A, AAC, OGG, Opus. Vídeo: MP4, MKV, AVI, MOV, WebM, M4V |
| Vários arquivos | Selecione mais de um no mesmo envio | Cada arquivo vira um trabalho; todos recebem os ajustes desse envio |
| YouTube | Cole uma URL ou busque por nome e selecione a miniatura do resultado | O servidor tenta identificar o título; o download ocorre quando a tarefa é preparada/processada |
| Biblioteca | Escolha um item no seletor | Reutiliza um original já armazenado e evita outro upload |

Para guardar uma mídia sem criar um trabalho, use os formulários da **Biblioteca**. A área de criação prepara trabalhos; a Biblioteca armazena e organiza arquivos.

O seletor lista extensões comuns, mas o codec interno precisa ser decodificável pelo FFmpeg. Uma mídia processável pelo servidor pode não ser reproduzível diretamente no navegador.

## 3. Modo Rápido

Use este modo quando quiser selecionar a música e aproveitar o perfil global preparado pelo administrador.

1. Em **Criar**, escolha **Rápido**.
2. Informe uma única fonte: busque uma música no YouTube e escolha a miniatura, cole uma URL, envie arquivo(s) ou escolha um original da Biblioteca. Buscar e colar link têm o mesmo destaque.
3. Para conferir ou editar a letra, abra **Letra-guia desta mídia**. Logo abaixo, em **Personalizar (opcional)**, escolha o fundo se desejar.
   - **Surpresa:** usa a seleção/coleção configurada pelo administrador;
   - **Vídeo original:** reaproveita a imagem do clipe quando a entrada é vídeo;
   - **Escolher fundo:** envia uma imagem ou vídeo;
   - **Da Biblioteca:** usa um fundo já salvo;
   - **Link de fundo:** solicita outro vídeo como fundo.
4. Em **Personalizar**, confira o perfil, as vozes de apoio e a sincronização. Com o canal conectado, confira **Publicar no YouTube ao concluir**, a playlist e **Alterar título (opcional)**. Recolher o painel preserva suas escolhas. Desmarque a publicação se quiser guardar o vídeo apenas no servidor.
5. Toque em **Criar meu karaokê** e acompanhe a aba Criar.
6. Se o perfil exigir revisão, corrija as legendas quando o editor aparecer.
7. Ao concluir, visualize ou baixe o resultado.

O perfil global determina modelo, leitura da voz, origem da transcrição, animação, tamanho, cor e posição das legendas, organização de versos, VAD, revisão, salvamento e opção de somente remover vocais. Para controlar essas opções em um envio específico, use **Detalhado**.

Se o administrador desabilitar o modo rápido, a interface usará os outros modos disponíveis. A ausência de uma coleção de fundos utilizável pode exigir outro fundo; não é possível garantir um sorteio sem arquivos válidos.

## 4. Modo Detalhado

### Fonte e perfil da voz

1. Escolha **Detalhado**.
2. Selecione Enviar, YouTube ou Biblioteca na área da mídia.
3. Escolha um perfil salvo ou um ponto de partida.
4. Ajuste a leitura da voz e o modelo Whisper.

Os perfis de leitura incluem **Karaokê equilibrado**, **Canto contínuo**, **Voz difícil** e **Criação rápida**. São combinações de parâmetros para situações diferentes, não classificações de qualidade garantida. Experimente em um trecho representativo da mídia antes de um lote grande.

Modelos maiores tendem a consumir mais RAM e tempo. Large V3 Turbo, Large V3, Medium, Small e Tiny aparecem nos controles conforme a área e disponibilidade. A instalação de novos modelos é administrativa; consulte Ajustes antes de selecionar um modelo ainda indisponível.

### Letra-guia

1. Selecione a música e abra **Letra-guia desta mídia** nos modos Rápido ou Detalhado.
2. **Automática** faz uma tentativa ao selecionar a mídia. A letra só é usada quando título, artista e versão correspondem; uma busca sem correspondência mantém a guia vazia e permite continuar com o Whisper.
3. Para escolher por conta própria, toque no campo de busca, informe título ou artista e use **Buscar** ou Enter. Você assume o modo **Manual** imediatamente; escolha **Usar esta letra** nos resultados ou cole/edite o texto no campo de guia.
4. **Salvar** conserva sua escolha. **Limpar** deixa somente esta mídia sem guia, em modo Manual. Atualizações de andamento não interrompem o teclado, apagam resultados nem substituem o que você digitou.
5. Para repetir a tentativa automática após uma falha, selecione Manual e depois Automática com a guia vazia. Respostas de uma mídia anterior são ignoradas. Guias automáticas da versão anterior passam por nova conferência; guias manuais permanecem.

A letra-guia orienta o contexto e o vocabulário do Whisper. Após a transcrição, cada palavra é conferida: correspondências confiáveis corrigem a grafia sem alterar seus tempos. Trechos ausentes e diferenças permanecem visíveis no relatório local; uma segunda análise da gravação pode recuperar palavras. O processamento não insere automaticamente versos que o Whisper não reconheceu.

A letra-guia orienta o reconhecimento, mas não garante que a gravação tenha os mesmos versos, repetições ou arranjos. Letras e traduções podem ter direitos próprios; verifique autorização antes de copiar ou publicar.

A guia fica vinculada à mídia selecionada nos modos Rápido e Detalhado. **Salvar** e **Limpar** alteram somente essa mídia; itens já enviados à fila conservam uma cópia do texto. Ao trocar de arquivo, link ou original da Biblioteca, o editor mostra a guia correspondente. Em lotes, a guia exibida vale somente para o arquivo indicado; para escolher guias distintas, prepare cada mídia separadamente.

### Sincronia local e vozes de apoio

A partir da 11.0, o Whisper define o texto e toda a sincronia. Letras sincronizadas também são apenas guias; seus horários são descartados. Refazer recria legendas e vídeo com essa política, aproveitando áudio e análise compatíveis. Revisões antigas baseadas em versos LRC são refeitas para não reintroduzir os horários externos.

O Whisper fornece as palavras, o ritmo e os tempos da gravação em todos os karaokês. Letras manuais ou encontradas online, inclusive LRC, servem apenas como guia: seus horários, offsets e quebras de verso não controlam a legenda. A guia orienta o contexto e o vocabulário do modelo; depois, todas as palavras reconhecidas são comparadas. Correspondências confiáveis recebem a grafia e pontuação da guia, sem mover os tempos. Palavras ausentes ou sem correspondência permanecem registradas como diferenças. Uma segunda análise local do áudio completo pode recuperar essas palavras; o resultado só substitui o primeiro quando melhora a correspondência sem perda relevante de confiança acústica. A guia não cria palavras nem tempos sem reconhecimento na voz. O padrão é enviar o arquivo original diretamente ao Whisper, mesmo com backing vocals ativos. A separação serve para montar o instrumental do vídeo e só alimenta o reconhecimento quando a fonte Vocais separados é escolhida explicitamente. Para o modelo, o FFmpeg apenas decodifica a fonte em PCM float32 mono/16 kHz, preservando a duração, os silêncios e as notas sustentadas, sem filtros extras ou VAD no karaokê; o modelo escolhido usa precisão máxima. A abertura com o título permanece fora do relógio da música. Vídeos existentes precisam ser refeitos para aplicar a 11.0.

**Preservar backing vocals** separa a voz principal das vozes de apoio localmente com o modelo UVR-BVE, depois soma as vozes de apoio ao instrumental do Demucs. Ajuste seu volume de 0 a 100% ou desative a opção para a música. Ela está disponível nos modos Rápido e Detalhado, inclusive na personalização do rápido. O modelo é baixado no primeiro uso, fica no volume persistente e aumenta o tempo de processamento. A qualidade depende da gravação; a separação pode deixar vazamentos ou perder harmonias. O modo SRT mantém o áudio completo e não usa esta separação.

### Fundo e legenda

Escolha **Vídeo original**, **Imagem / Vídeo** ou **Cor sólida** (preto) como modo de fundo. Para imagem/vídeo, envie um arquivo, use a Biblioteca ou um link. O áudio do fundo não é usado como trilha do karaokê.

Em **Sílabas (varredura)**, a cor avança dentro das palavras pelos tempos locais. Em **Palavras**, a palavra inteira recebe o destaque com uma transição curta de cor no seu início. **Linhas** e **Frase estática** mantêm o texto na cor escolhida durante o intervalo da frase reconhecida. Estas opções seguem o Whisper mesmo quando há uma letra-guia sincronizada. O modo por sílabas não garante alinhamento fonético perfeito. O verso e a prévia ficam em regiões separadas em todas as posições; a primeira linha na introdução não é duplicada pela contagem regressiva.

### Mais ajustes

| Controle | Efeito |
| --- | --- |
| Posição do texto | Coloca a legenda na parte inferior, central ou superior |
| Cor do destaque e tamanho | Define o destaque das palavras cantadas ou a cor da frase estática e o tamanho do texto |
| Palavras por linha | Organiza as quebras visuais do mesmo verso; zero usa o padrão automático |
| Caracteres por linha | Organiza a largura visual sem trocar de verso; zero usa o padrão automático |
| Fonte da transcrição | Áudio original completo por padrão, também com backing vocals ativos. Vocais separados é uma escolha opcional; nesse caso usa a voz principal quando backing vocals estiver ativo |
| Prévia da próxima frase | Mostra antecipadamente o próximo trecho |
| Legenda no início | Permite apresentar a primeira linha desde o início |
| Áudio completo / VAD | Karaokê sempre mantém silêncios e canto, sem VAD; o filtro continua disponível no modo SRT |
| Quebra por pontuação | Considera pontuação na divisão de versos |
| Texto “Instrumental” | Mostra indicação nos intervalos sem legenda |
| Salvar mídias na Biblioteca | Controla o arquivamento de mídias de entrada; os resultados têm salvamento próprio |
| Somente remover vocais | Faz a separação e renderiza vídeo instrumental, sem transcrição/legenda |
| Revisar antes de finalizar | Abre o editor após a transcrição |

Em **Perfil de Ajustes**, dê um nome à configuração e toque em **Salvar Perfil**. Selecione um perfil para reaplicá-lo. **Excluir** remove o perfil selecionado; não exclui as mídias já produzidas com ele.

O Whisper mantém as palavras e os tempos reconhecidos, com a grafia conferida quando há guia, e o processamento local organiza as frases por pausas, pontuação e início de frase. Os limites de palavras e caracteres apenas quebram linhas dentro da tela: não antecipam a troca de verso nem separam trechos como “me deu”. Uma proteção automática ainda divide blocos excepcionalmente longos sem pontuação. O texto aguardando o canto fica branco e recebe a cor escolhida conforme é cantado. A posição do verso e da prévia permanece estável mesmo quando muda a quantidade de linhas. A próxima frase aparece durante os três segundos da contagem regressiva.

Após atualizar o servidor, use **Refazer** no resultado anterior para recriar legenda e vídeo, reaproveitando a análise compatível do Whisper. Refazer cria um novo trabalho; confirme novamente a revisão, se estiver habilitada. A migração para 11.0 invalida legendas, vídeo e revisões antigas baseadas em versos externos. Mudanças posteriores apenas no visual preservam a revisão acústica. Um MP4 já concluído continua contendo a legenda antiga até ser reprocessado.

## 5. Legendar vídeo com Whisper e SRT

Este modo transcreve a fala com os tempos do áudio original e salva as legendas em arquivos SRT. Por padrão, cria também um MP4 com legendas embutidas. Vídeos mantêm a imagem original. Entradas de áudio, mesmo com capa incorporada, usam o fundo padrão. Não há animação de karaokê, separação de vocais ou abertura de título.

1. Escolha **Legendar vídeo**. Se quiser só os arquivos SRT, marque **Apenas legenda (SRT)** no início do formulário.
2. Envie áudio/vídeo, cole um link, busque no YouTube ou escolha um original da Biblioteca.
3. Em **Segundo SRT traduzido**, o padrão é **Português (Brasil)**, com detecção automática pelo LibreTranslate. Também é possível selecionar outro destino ou **Não traduzir**.
4. Configure modelo Whisper, leitura da fala e VAD. O filtro de fala mantém os tempos no áudio completo.
5. Habilite a revisão se quiser corrigir o original antes da tradução.
6. Decida se a mídia de entrada deve ser salva na Biblioteca e toque em **Gerar apenas legenda** ou **Legendar vídeo**.
7. Em **Resultados**, baixe o SRT original e, quando disponível, o traduzido. Se tiver solicitado o MP4, também poderá assistir a ele e baixá-lo.

O painel **Legendas dos vídeos** começa recolhido e mostra um resumo dos padrões salvos. Toque em **Personalizar legendas** para abrir os ajustes de aparência, idioma e fundo, com uma prévia de cores e posição. Fechar os ajustes preserva a edição; **Salvar padrões de legendagem** aplica as mudanças aos próximos itens da fila.

Em **Ajustes → Legendas dos vídeos → Personalizar legendas**, o administrador configura cor, tamanho e posição do texto, cor e opacidade do fundo da legenda, e cor/imagem/vídeo de fundo para entradas de áudio. Imagens e vídeos vêm da Biblioteca do administrador. Um vídeo de origem sempre tem prioridade sobre esse fundo. Áudios geram vídeos em 1280×720; vídeos mantêm suas dimensões e proporções, com ajuste mínimo de dimensões ímpares para codificação. Cada novo item com vídeo guarda uma cópia das configurações e do fundo, sem mudar itens que já estão na fila.

**Legenda embutida no vídeo** usa a tradução quando disponível por padrão. O administrador pode escolher **Sempre no idioma original**; o SRT traduzido continua disponível para download. Se a tradução falhar ou não for solicitada, o vídeo usa o SRT original. A legenda respeita os tempos das falas e não preenche silêncios. A tradução preserva esses tempos. O áudio é transcrito diretamente da mídia original, sem recompressão intermediária para MP3.

Com o Telegram configurado, o grupo recebe por padrão o SRT traduzido como documento e os links do original e da tradução assim que a tradução termina. Isso vale mesmo que o vídeo use a legenda original. Em **Apenas legenda (SRT)**, se você escolher **Não traduzir** ou a tradução falhar, o grupo recebe o arquivo original. Se o Telegram recusar o anexo, o aplicativo tenta enviar apenas os links disponíveis. Em **Telegram → Só legendar**, ajuste **Enviar arquivo SRT assim que estiver pronto** e a opção de links. Qualquer pessoa com o link e acesso ao endereço do aplicativo pode baixar o arquivo sem login.

Se você pedir vídeo, o aplicativo renderiza o MP4 após a entrega da legenda e envia o vídeo compactado com links para os arquivos completos. A tradução depende do **LibreTranslate** configurado pelo administrador. Se o serviço falhar, o vídeo usa o SRT original. Se a transcrição falhar antes de gerar a legenda, não há arquivo para entregar.

### Configuração e atualizações do LibreTranslate

1. Abra **Ajustes → Tradução das legendas**, como administrador.
2. Informe a URL base do serviço, incluindo a porta. Use um endereço acessível pelo container do Karaokê; `localhost` refere-se ao próprio container.
3. Informe a chave de API somente se sua instância exigir. Deixar o campo vazio mantém a chave salva; marque **Remover chave salva** para apagá-la.
4. Salve e use **Testar e atualizar idiomas**. O teste consulta `/languages`, envia um pequeno SRT por `/translate_file` com origem `auto` e destino `pt-BR` e baixa sua tradução.
5. Se houver lentidão, aumente o tempo limite por requisição. Verifique se a tradução de arquivos está habilitada e se o limite de upload aceita o SRT. O padrão de espera é de 1.800 segundos; a API não informa percentual interno da tradução.
6. Atualize a imagem LibreTranslate no CasaOS/Docker quando necessário. Para atualizar os modelos, use os recursos do próprio LibreTranslate, como `LT_UPDATE_MODELS=true` na inicialização de manutenção. Depois teste novamente pelo Karaokê.

A URL, chave e tempo limite ficam em `/data/output/libretranslate.json`, no volume persistente. Mudanças salvas valem para a próxima tradução; uma tradução em andamento mantém sua configuração inicial. O cliente consulta os idiomas novamente a cada trabalho, envia o SRT completo por `/translate_file` e baixa o arquivo traduzido. Antes de publicar o resultado, verifica se a quantidade e os tempos das legendas foram preservados. Erros temporários têm até três tentativas; erros de chave, idioma ou formato são informados sem apagar o original. O botão de teste envia um pequeno SRT e baixa sua tradução; não instala pacotes nem atualiza a imagem do LibreTranslate.

Não há corte fixo de duração no modo. Ainda é necessário ter espaço para mídia, modelos, cache e resultados; o proxy e a instalação podem impor limites adicionais.

## 6. Revisão de texto e tempos

Ative a revisão antes do envio ou escolha **Legendas** na fila. Em **Biblioteca → Resultados**, o botão **Legendas** dos vídeos com projeto preservado abre a revisão mesmo que o item já tenha saído da fila.

1. Mova a barra de reprodução do vídeo ou áudio para localizar o trecho. A lista destaca a linha e a prévia mostra o texto durante o intervalo correspondente. A abertura do título fica fora dessa contagem.
2. Para procurar um verso, digite parte da letra em **Buscar na legenda**. Use as setas para percorrer os resultados. A busca ignora acentos e diferenças entre maiúsculas e minúsculas. **Anterior** e **Próxima** percorrem as linhas na ordem em que aparecem.
3. Ao rolar a lista durante a reprodução, a rolagem automática para. Marque **Seguir reprodução** para voltar ao trecho que está tocando. Toque em um campo para pausar e editar.
4. **Linha aqui** cria um campo no tempo do player. **+ Antes** e **+ Depois** inserem linhas junto ao verso escolhido. A lixeira remove apenas a linha correspondente. Confira os tempos sugeridos, em especial quando não há intervalo livre. Os tempos dos versos vizinhos permanecem iguais.
5. Informe o início e o fim em `MM:SS.cc` ou em segundos. Mantenha os inícios em ordem crescente e o fim de cada verso depois do início. Preencha o texto e mantenha pelo menos uma linha.
6. Em projetos da fila ou da Biblioteca, **Salvar alterações nesta execução** guarda a revisão para retomar depois. **Salvar e renderizar** gera a nova versão. Em uma revisão durante o processamento, **Continuar sem editar** mantém a transcrição anterior.

No karaokê, a renderização ocorre depois da revisão. No modo SRT, a revisão é do original, antes da tradução opcional. Enquanto aguarda a revisão, esse trabalho mantém a fila ocupada.

A revisão não é a pausa administrativa para reinício. Ao atualizar o servidor durante a edição, salve o trabalho e use o procedimento de manutenção descrito abaixo.

## 7. Fila de processamento

### Criar outro trabalho durante o atual

1. Mantenha a aba **Criar** aberta para acompanhar o progresso principal.
2. Toque em **Adicionar à fila**, ao lado de **Cancelar**.
3. A tela abre o formulário inicial e um aviso compacto sobre a tarefa atual. Escolha Rápido, Detalhado ou Legendar vídeo.
4. Informe arquivo(s), link ou Biblioteca e configure o novo trabalho. **Voltar ao andamento** retorna à visualização da tarefa sem cancelar nada.
5. Envie o formulário. A tela mostra **Adicionando à fila** enquanto o servidor recebe e confirma os itens. O acompanhamento e a contagem real da fila voltam somente após essa confirmação.

Ao escolher uma música na busca, o título acompanha o link até a fila. Ao colar um link, o servidor pode consultar o nome sem baixar a mídia, mesmo com a fila pausada. Se o YouTube demorar, você verá o código do vídeo até a identificação. Se a consulta falhar, o download ou a próxima inicialização da fila pode recuperar o nome. O título escolhido para publicar no canal é independente.

Atualizações do processo atual não fecham o formulário nem interrompem o carregamento. Se a tarefa terminar durante a inclusão, o aviso muda e você pode continuar. Cada envio conserva suas opções. Se selecionar vários arquivos no mesmo formulário, todos usam o modo e os ajustes daquele envio; a letra-guia é vinculada somente ao arquivo indicado no editor, e os demais buscam suas próprias guias; para misturar configurações, faça envios separados. Se um arquivo falhar, os já aceitos permanecem na fila e apenas os pendentes continuam selecionados para tentar novamente. O erro aparece junto ao formulário. A contagem de itens aguardando acompanha o estado atual da fila, sem uma mensagem fixa de sucesso acima do processo.

Você pode baixar vídeos de fundo pela Biblioteca durante um processamento. O download usa temporários e acompanhamento próprios, sem alterar cache, letra ou áudio da tarefa em andamento. Recarregar a Biblioteca conserva a mídia escolhida no formulário.

### Permissões e limites

- O servidor processa uma tarefa por vez.
- Cada perfil pode ter até 25 trabalhos ativos, incluindo o que estiver em execução.
- Qualquer perfil autenticado pode adicionar tarefas enquanto outro perfil está processando.
- Usuários comuns visualizam e gerenciam os próprios itens; o administrador gerencia todos.
- Somente o administrador pode alterar a ordem, incluindo tarefas de outros perfis.
- Notificações e resultados são enviados apenas ao dono da tarefa e à administração; não são distribuídos aos demais perfis.

### Reordenar, remover e cancelar

Como administrador, use **↑ / ↓** para mover itens aguardando. Um item em processamento não muda de posição. Os demais perfis não veem esses botões.

Toque no título da **Fila de processamento**, no painel do último resultado em **Criar** ou em **Biblioteca → Resultados** para abrir ou recolher. Cada perfil guarda as três escolhas separadamente no navegador ou app daquele dispositivo.

**Remover** tira da lista apenas o item selecionado, inclusive se já foi concluído. Se estiver aguardando, confirme para cancelar sua execução. Durante o processamento, **Remover ao terminar** deixa a tarefa concluir e retira o item da lista ao final. Essas ações preservam os resultados da Biblioteca e mantêm o ciclo normal de limpeza do cache. **Cancelar Processamento** encerra a tarefa atual. A próxima tarefa elegível começa se a fila estiver ativa e não houver uma pausa/revisão impedindo o avanço.

O item em processamento aparece primeiro, seguido dos pendentes na ordem real da fila; os encerrados ficam abaixo. Ao refazer um item, a nova execução aparece entre os pendentes, acima dos resultados já concluídos. Trabalhos encerrados continuam na própria lista com os botões **Legendas**, **Rápido** e **Detalhado**; Legendar vídeo usa **Ajustes**. A lista e o cache são substituídos quando uma nova mídia é aceita após esgotar os pendentes, ou apagados pelo botão **Apagar cache da fila**. Refazer um item conserva a fila atual. Os resultados salvos continuam em **Biblioteca → Resultados**, inclusive depois da troca de fila.

## 8. Progresso e pausa por etapa

O número maior e a barra são o **progresso total**. O indicador menor representa a **etapa atual**, incluindo transcrição, separação de backing vocals e renderização do MP4 de áudio quando há informação disponível. O backing-vocal distingue preparação do áudio, preparação dos blocos, análise da voz e geração das faixas. Cada subetapa mostra sua própria porcentagem quando ela existe; 100% da preparação não significa conclusão da análise. A análise começa em 0% e avança somente após concluir cada bloco. A reconstrução e o salvamento das faixas ficam sem estimativa percentual até sua conclusão. O Telegram envia um aviso ao iniciar cada etapa, sem mensagens repetidas de porcentagem. A transcrição avisa no início; a conferência da guia e eventual reanálise aparecem no andamento com contagens e progresso. A tradução informa início e resultado, pois o LibreTranslate não oferece percentual interno contínuo. Downloads, carregamento de modelo e certas operações podem não fornecer um percentual contínuo.

O total combina etapas com pesos; não mede diretamente tempo restante. Um avanço de 50% não significa que falta metade do tempo. CPU, duração, modelo, disco, rede e complexidade do áudio alteram a duração.

### Pausar para atualizar

A pausa de manutenção é exclusiva do administrador.

1. Na área junto da fila, toque em **Pausar ao concluir etapa**.
2. Aguarde a etapa atual terminar e a interface confirmar que a pausa foi efetivada.
3. Preserve o volume `/data`, incluindo os diretórios da fila e arquivos intermediários.
4. Atualize ou reinicie o servidor.
5. Abra a interface e toque em **Retomar fila**.

A pausa não interrompe a etapa pela metade. O servidor reutiliza resultados concluídos que ainda estejam disponíveis. Um encerramento forçado antes da confirmação pode exigir repetir a etapa em andamento. Consulte [DEPLOYMENT.md](DEPLOYMENT.md) para os comandos e backup.

## 9. Biblioteca e resultados

| Seção | Conteúdo | Ações na interface |
| --- | --- | --- |
| Originais | Áudios/vídeos guardados por upload, link ou processamento | Usar, Ver quando compatível, Renomear, Excluir |
| Fundos | Imagens e vídeos destinados ao visual | Usar, Ver quando compatível, Renomear, Excluir |
| Resultados | MP4 final e SRT gerado | Ver quando compatível, Baixar, Renomear, Excluir |

**Resultados** aparece primeiro, com os mais recentes no topo. Toque no título de cada seção para mostrar ou esconder seu conteúdo, como no manual. Expanda **Adicionar à biblioteca** para enviar mídia ou guardar um link autorizado. A ação **Usar** preenche a fonte/fundo para a criação; confira o modo e os demais ajustes antes de enviar.

No PC, os resultados são apresentados em uma grade compacta; no celular, os cartões se ajustam à largura disponível. Para remover vários arquivos, toque em **Selecionar** na categoria desejada, marque os itens e use **Excluir selecionados**. **Selecionar todos** marca todos os arquivos listados daquela categoria; confirme a exclusão para removê-los. O administrador pode selecionar arquivos de vários perfis. A exclusão é permanente e não afeta as outras categorias. Se alguma remoção falhar, os itens restantes continuam selecionados para nova tentativa. Use **Concluir seleção** para sair sem excluir.

Toque no título de um item para expandir o nome completo. A visualização inclui controles de avanço/retrocesso de dez segundos quando a mídia permite. SRT é entregue como arquivo de texto, não como vídeo.

Os resultados de vídeo têm miniatura independente, com frame escurecido e título; SRTs têm um cartão de título. As miniaturas são geradas localmente sob demanda e armazenadas em `/data/cache/thumbnails`. Novos vídeos incluem uma abertura silenciosa de três segundos com a capa, antes do conteúdo. Áudio, imagem e legenda do conteúdo começam juntos depois dela: a abertura não encobre falas nem muda sua sincronização. Vídeos já salvos recebem miniaturas na Biblioteca, mas não são reeditados automaticamente. O modo Legendar vídeo não ganha abertura nem deslocamento de tempos.

O administrador acessa resultados de todos os perfis, identificados pelo proprietário, mesmo quando os nomes são iguais. Download, visualização, renomeação e exclusão dos resultados usam esse proprietário para evitar selecionar o arquivo de outra conta por engano. Contas comuns permanecem limitadas à própria Biblioteca.

Ao refazer um karaokê usando o cache, o aplicativo pode reutilizar o áudio extraído, a separação e a transcrição compatível. Revisão, ASS e vídeo final são produzidos para a nova tarefa; checkpoints do trabalho anterior não são reutilizados. Retomar uma tarefa pausada é diferente: mantém os checkpoints da própria tarefa para não perder etapas concluídas.

Na conclusão da tarefa, os botões da tela dão acesso ao MP4 ou aos SRTs. No Android, os arquivos são salvos pelo sistema em **Downloads**; nomes repetidos recebem sufixos. No PC, o destino depende das preferências do navegador.

## 10. Telegram

### Configurar o destino

1. No Telegram, crie um bot pelo **@BotFather**, seguindo as instruções oficiais.
2. Abra a conversa com o novo bot e envie uma mensagem inicial. Para um grupo, adicione o bot e permita mensagens e arquivos.
3. Obtenha o Chat ID do destino por um meio de confiança. O nome do grupo ou usuário não substitui automaticamente o identificador esperado.
4. Em **Ajustes → Telegram → Editar**, informe token e Chat ID.
5. Toque em **Salvar Telegram**.
6. Toque em **Verificar conexão** para consultar o bot, o destino e as permissões. Essa verificação não envia mensagens.
7. Toque em **Enviar mensagem de teste**. Aguarde a confirmação e confira a mensagem no Telegram; nenhum vídeo precisa ser processado para testar.

O painel distingue configuração salva de conexão verificada. Ele mostra a última tentativa de envio e informa como corrigir token, Chat ID, permissões ou conexão do servidor. A internet e o DNS relevantes para o envio são os do servidor, mesmo se você acessar o app pela rede móvel. Em conversa privada, inicie o bot; em grupos/canais, permita mensagens e vídeos. Uma migração oficial do grupo para supergrupo atualiza o destino automaticamente. Edições não salvas desabilitam a verificação e o teste até salvar ou fechar a edição.

Quando o karaokê é publicado no YouTube, **Assistir no YouTube** aparece na mensagem do resultado. Se o upload terminar depois, a legenda da mesma mensagem é atualizada, preservando os links de download e o vídeo já recebido. Para resultados anteriores sem mensagem registrada ou quando a mensagem original não pode mais ser editada, chega uma confirmação com o link. O link só é incluído após a conclusão do envio, capa, playlist e privacidade no YouTube.

Os avisos seguem a ordem de cada destino e respeitam pausas solicitadas pelo Telegram, com tentativas limitadas. Uma confirmação de leitura perdida por timeout não provoca uma cópia automática da mesma mensagem. Se o vídeo for recusado, o app mantém a indicação de falha do anexo mesmo quando a mensagem com os links for entregue. O histórico exibido se refere ao funcionamento desde a inicialização atual do servidor.

Cada conta pode ter uma configuração própria. O bot administrativo também pode receber os avisos de trabalhos dos perfis sob sua gestão, conforme as configurações existentes.

### O que é enviado

- início e etapas intermediárias;
- resultado da busca de letra-guia quando aplicável;
- SRT traduzido assim que estiver pronto e, se solicitado, vídeo compactado ao final do processamento, com os links de download disponíveis.
- tempo total de processamento acumulado pelo trabalho;
- links local e externo disponíveis.

O tempo informado soma o processamento das etapas, incluindo retomadas registradas; não deve ser interpretado como tempo desde a entrada na fila nem como duração do envio final ao Telegram.

Para vídeos grandes, o servidor tenta gerar uma prévia compactada temporária para o Telegram. O original da Biblioteca não é substituído. A fila aguarda o fluxo de envio terminar antes de iniciar a próxima tarefa. Uma tentativa pode terminar em erro, timeout ou mensagem com links; a entrega não é garantida para qualquer tamanho.

### Links local e externo

O link local só funciona em uma rede que alcance o servidor. O externo depende do endereço configurado na administração, roteamento e HTTPS/proxy válidos. Configurar uma URL não abre portas nem cria um túnel.

Os links usam identificadores aleatórios e não exigem a sessão do navegador. Eles não têm expiração automática implementada. Quem receber o link poderá usá-lo enquanto o arquivo e o registro existirem. Proteja mensagens e destinos.

## 11. Administração

### Modelos de reconhecimento

Em **Ajustes → Modelos de reconhecimento**, consulte os modelos disponíveis e os já baixados. O administrador instala modelos; as contas usam os modelos compartilhados. Verifique internet, disco e RAM antes de baixar ou selecionar modelos grandes.

### Padrões do Modo Rápido

Abra os grupos de transcrição, visual e fluxo. Configure modelo, perfil da voz, origem do áudio, VAD, busca de letra, estilo, fonte, versos, fundo, revisão e salvamento. Marque os fundos da coleção aleatória e salve em **Salvar perfil do Modo Rápido**. **Restaurar padrão** permite voltar aos valores iniciais; confira a tela e salve a configuração desejada.

### Downloads do YouTube e renovação de sessão

Em **Ajustes → Downloads do YouTube**, cole o link e toque em **Testar link**. O teste consulta o vídeo com o mecanismo do servidor; não inicia o processamento nem comprova que o arquivo completo já foi baixado. Se o YouTube mudou seu mecanismo, use **Atualizar mecanismo**. A instalação é preparada em separado, inclusive durante Demucs ou Whisper, e somente a aplicação aguarda downloads ativos. O servidor seleciona a versão mais recente entre a imagem Docker e o volume persistente.

Na 11.4.1, pastas de pacotes antigos ainda ocupadas não bloqueiam uma atualização nem fazem uma instalação concluída aparecer como falha. Cada tentativa usa uma pasta nova; a versão anterior é restaurada se a ativação falhar. Se aparecer o erro `Directory not empty` na 11.4, atualize primeiro o servidor e repita **Atualizar mecanismo**. Não é necessário apagar pastas nem reconectar o canal.

Use **Atualizar playlists**, junto da seleção de destinos, para consultar novamente a lista sem gerar uma nova autorização. As escolhas ainda não salvas do mesmo canal permanecem. Se a resposta estiver indisponível, a tela informa o erro e permite uma nova tentativa; uma falha não é tratada como ausência de playlists. **Verificar e renovar conexão** continua disponível para testar a autorização. Depois de uma falha temporária de renovação, as consultas de status não adiam o prazo da próxima tentativa automática. Erros internos incluem um código para localizar o diagnóstico em **Logs atuais**, no próprio app, sem expor credenciais.

O Sal0 tenta acessar vídeos públicos sem login. Se o YouTube pedir autenticação e houver uma sessão válida, o app usa essa sessão e a reaproveita nas próximas consultas. Quando o YouTube fornece uma atualização durante uma consulta bem-sucedida, o app salva a sessão atualizada. A sessão de downloads é independente da conta conectada para publicar. O resultado da última consulta aparece em **Downloads do YouTube**.

Se o YouTube exigir login e não houver uma sessão válida, abra **Importar ou substituir a sessão de downloads** e siga estes passos.

1. No Firefox para Android, instale [cookies.txt](https://addons.mozilla.org/pt-BR/android/addon/cookies-txt/) e permita a extensão em navegação privativa.
2. Em uma aba privativa, faça login no YouTube. Na mesma aba, abra `https://www.youtube.com/robots.txt`.
3. Exporte os cookies do site em formato Netscape pela extensão e feche a aba privativa. As [instruções do yt-dlp](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) explicam como evitar a rotação da sessão exportada.
4. Selecione o TXT no formato Netscape ou uma exportação JSON de cookies de até 512 KB. Também é possível colar o conteúdo. Toque em **Salvar sessão** e depois em **Testar link**. O arquivo de autorização do canal não contém a sessão de downloads.

Use apenas arquivos exportados por você e envie-os por uma conexão privada e segura. O app filtra os domínios YouTube e Google e grava os dados com permissão 0600. Um arquivo incompleto, sem login ativo ou inválido não substitui a sessão anterior. **Remover sessão de downloads** preserva o canal e as playlists. Se o YouTube continuar exigindo uma confirmação humana, confirme o login no navegador e importe uma nova sessão ou use a mídia original na Biblioteca. A renovação depende das atualizações que o YouTube oferece e das permissões da sua conta.

### Usuários

Na seção administrativa, informe usuário, senha e função e toque em **Adicionar Usuário**. Uma conta administrativa tem acesso ampliado: conceda essa função somente quando necessário.

Excluir um usuário revoga suas sessões, mas não constitui uma operação universal de apagamento de mídias, backups e links. Antes de excluir uma conta, defina com o operador a retenção dos seus dados.

### Diagnóstico

Use **Logs atuais** para baixar o diagnóstico do servidor. O conteúdo pode conter nomes de mídias, endereços ou detalhes de falhas. Revise antes de enviar a terceiros. Vulnerabilidades devem seguir [SECURITY.md](SECURITY.md).

## 12. Configurações do Android

O botão **Configurações do app**, na faixa inferior do APK, abre os campos de Wi-Fi, endereço local e externo. Ele funciona mesmo se o servidor não carregar.

**Salvar e reconectar** aplica os endereços. **Voltar ao karaokê** ou Voltar do Android sai sem salvar. A tela atual da WebView é fechada ao abrir as configurações; formulários não enviados precisam ser refeitos. Processos já aceitos continuam no servidor.

A faixa desaparece junto da interface ao reproduzir um vídeo em tela cheia e volta ao sair desse modo. A permissão de localização serve à leitura do nome do Wi-Fi quando exigida pelo Android; sem ela, o aplicativo tenta as rotas sem confirmar o SSID.

Consulte [android/README.md](android/README.md) para instalação, assinatura e solução de conexão.

## 13. Problemas frequentes

| Sintoma | O que conferir |
| --- | --- |
| Servidor não abre | Container ativo, porta publicada, endereço do servidor e rede; no Android, revise os endereços na faixa inferior |
| APK mostra erro HTTPS | Certificado válido e nome do domínio; o aplicativo não ignora erros de certificado |
| Link do YouTube falha | Disponibilidade e autorização da mídia, internet do servidor e atualização do mecanismo |
| Demucs demora | O processamento em CPU pode ser longo; confira carga, RAM, disco e logs antes de cancelar |
| Backing-vocal parece parado em 0% | O primeiro bloco de análise em CPU pode demorar. Confira a subetapa e os registros mais recentes; o aviso de NNPACK incompatível não é, sozinho, uma falha fatal |
| Whisper parece parado | Carregamento/download do modelo, duração do áudio e etapa atual; o percentual pode não mudar continuamente |
| Tradução falha | Baixe o original; em Ajustes teste o LibreTranslate, confira endereço, chave, idioma PT-BR, limite de upload e tempo de resposta |
| Fila não avança | Pausa administrativa, revisão aguardando ou envio ao Telegram ainda em andamento |
| Sem botão para adicionar | Verifique a sessão e o limite de 25 trabalhos; use Adicionar novo processo para abrir os formulários |
| Telegram sem anexo | Permissões do bot, destino, conectividade, tempo de envio e resultado da compressão; procure os links |
| Download não aparece no Android | Pasta Downloads, notificações do gerenciador, espaço livre e permissões em versões antigas |
| Arquivo não reproduz no navegador | Codec incompatível; baixe e use um reprodutor compatível |
| Sincronia ou texto incorreto | Letra-guia, VAD, modelo e tempos; habilite revisão em um novo processamento |

A instalação prioriza processamento local, mas pode acessar serviços externos para fontes, modelos, letras, importação e Telegram. Consulte [PRIVACY.md](PRIVACY.md) e processe apenas material autorizado.

## YouTube e publicação por usuário

Os três modos e as entradas do YouTube na Biblioteca permitem pesquisar por nome, com miniaturas, título, canal e duração. A seleção preenche o link; a busca não inicia um processamento ou publicação sozinha.

### Conectar ou reconectar o canal pelo celular

1. Acesse o app pela rede local, endereço externo ou VPN e entre como administrador. Abra **Ajustes → Canal e publicação no YouTube → Conexão do canal**.
2. Na primeira vez, abra **Configurar conexão pelo celular (uma vez)**. No navegador do celular, ative **YouTube Data API v3** no projeto Google, configure o público do app e crie um cliente OAuth do tipo **TVs e dispositivos com entrada limitada**. Use a visualização para computador do navegador se necessário; não é necessário usar um PC.
3. Baixe o JSON dessa credencial ou copie ID e chave. Escolha o arquivo ou cole os campos no app e toque em **Salvar credencial e gerar código**. A credencial antiga de aplicativo para computador não serve para este fluxo; o Google valida o tipo antes de salvá-la.
4. Toque em **Copiar código** e **Abrir Google no navegador**. Se o navegador não abrir, acesse `google.com/device` no Chrome ou Firefox. Escolha a conta do canal, informe o código e permita o acesso ao YouTube. Volte ao app: ele consulta a aprovação e confirma o nome do canal.
5. O Sal0 renova o acesso ao canal em segundo plano, normalmente cinco minutos antes do vencimento, mesmo com o painel fechado. Em uma falha de rede durante a renovação, o app tenta de novo após um minuto e aumenta o intervalo até quinze minutos. Os envios que aguardavam a renovação voltam à fila do mesmo canal com o progresso preservado. **Verificar e renovar conexão** permite testar o acesso manualmente. Use **Reconectar canal pelo celular** se o Google exigir uma nova autorização.

O método autoriza o servidor sem navegador, usando a página oficial do Google no celular; dispensa HTTPS de retorno, portas adicionais, variáveis OAuth no Compose e o assistente Windows. Código pendente continua disponível ao reabrir o app. É possível cancelar ou gerar outro após expirar. Tokens e credenciais ficam privados em `/data/youtube`, com permissão 0600; a tela recebe somente o código para o usuário e o endereço do Google.

Projetos externos com público em **Teste** expiram a autorização após sete dias para os escopos do YouTube. Confira [Google Auth Platform → Público](https://console.cloud.google.com/auth/audience) e as condições para colocar seu projeto em produção. Isso não elimina a possibilidade de revogação, exigências de verificação ou nova aprovação da conta. O app renova tokens automaticamente enquanto o Google permitir, mas não pode aprovar o acesso por você. [Documentação Google](https://developers.google.com/identity/protocols/oauth2).

Reconectar o **mesmo canal** mantém playlists, tarefas e pontos de retomada. Envios que aguardam autorização retomam após a confirmação, sem iniciar outra publicação para um vídeo já enviado. Trocar para outro canal continua bloqueado enquanto houver envios pendentes para o anterior. Cota da API e sessão de downloads são tratadas separadamente da conexão do canal.

O grupo **Já tenho um arquivo do assistente antigo** preserva a importação de `youtube-autorizacao.json` e os assistentes anteriores. A conexão web com retorno HTTPS permanece disponível quando configurada no servidor.

### Playlists e publicação padrão de todas as contas

1. Abra **Playlist de cada usuário**, após conectar o canal.
2. Em cada cartão, defina **Playlist de destino** com uma playlist válida. Todas as contas começam com o envio marcado, sem precisar liberar cada pessoa individualmente.
3. Para o administrador, expanda **Padrões de publicação do administrador** e configure **Playlist padrão do administrador**.
4. Ajuste o modelo de título. `{title}` é substituído pelo nome da música. Toque em **Salvar playlists** e confira a confirmação.

Nos modos Rápido e Detalhado, com uma playlist definida no perfil, **Publicar no YouTube** começa marcado para todos os usuários, inclusive contas novas e configurações antigas. A privacidade automática é **Não listado**. Desmarcar no vídeo impede o envio. A playlist atribuída ao perfil é sempre incluída. **Enviar também para outras playlists** começa desmarcado e permite acrescentar destinos válidos do canal naquele vídeo. **Uma playlist definida no perfil é obrigatória**. Sem ela, o vídeo não é enviado, mesmo que o administrador selecione um destino para a tarefa. A playlist principal permanece a do perfil nos modos Rápido e Detalhado. Publicações manuais no painel administrativo conservam suas opções próprias. O título e a capa automática são preparados na conclusão. Sem conexão do canal, a opção fica indisponível.

### Publicar um resultado já pronto

Expanda **Publicar um vídeo já pronto**, escolha o resultado, confira título, privacidade e playlist, e revise a capa. A capa automática usa um frame do vídeo; trocar por JPEG/PNG é opcional. Toque em **Publicar vídeo selecionado** e acompanhe o histórico de publicações. Resultados do modo SRT, incluindo o MP4 gerado para áudio, nunca podem ser publicados no YouTube. O bloqueio vale para envio automático, manual e retomadas. Apenas vídeos de karaokê com origem confirmada aparecem na seleção; resultados antigos sem identificação de origem também ficam bloqueados.

O envio começa privado, aplica capa e playlist e então solicita a privacidade escolhida. Falhas aparecem no histórico e podem ser retomadas. Projetos de API sem auditoria podem ficar limitados a privado; miniaturas personalizadas dependem da permissão do canal. A API tem cota: ao atingir o limite, aguarde sua renovação. O aplicativo não compra cota automaticamente. Credenciais em modo de teste podem exigir nova autorização quando expirarem.

Consulte também [o guia de busca, sincronização, backing vocals e publicação](UPDATES_AUTOMATIC_KARAOKE.md).

A leitura de áudio para o Whisper usa o FFmpeg instalado no servidor, com conversão para mono a 16 kHz. Essa cópia usa PCM float32 com reamostragem de maior precisão e é usada apenas na análise da voz: mono a 16 kHz é o formato de entrada do Whisper, não uma configuração de baixa qualidade opcional. O modo de precisão máxima (float32 e busca de pelo menos dez hipóteses) é aplicado a todos os modelos selecionados e aumenta o uso de memória e o tempo em CPU. O modelo escolhido continua sendo respeitado. A preparação para Demucs e a mixagem usam PCM float32 estéreo a 44,1 kHz, frequência do separador. O karaokê final usa o instrumental estéreo a 44,1 kHz, com vozes de apoio quando ativadas, e é exportado em AAC a 320 kbps; a separação e a compressão podem alterar o som em relação à fonte. Isso evita incompatibilidades de abertura de arquivos no PyAV. Em caso de falha, repita a tarefa usando o cache disponível para aproveitar as faixas já separadas.

Quando um vídeo de fundo decorativo é maior que a música, o início do trecho é escolhido aleatoriamente a cada nova renderização, cabendo a música inteira até o fim do fundo. Vídeos curtos continuam em loop. O vídeo original da música mantém o início e a sincronização. O Whisper fornece as palavras e os tempos; toda letra externa serve apenas como guia de conferência.

## Uso do YouTube em uma instalação local

As funções de pesquisa, importação por link e publicação no canal continuam disponíveis e têm papéis diferentes:

- **Pesquisar** consulta o YouTube para localizar vídeos e exibir título, canal e miniatura. Isso não concede direitos sobre o conteúdo.
- **Importar por link** usa `yt-dlp` para obter a mídia escolhida. Use somente quando os direitos do conteúdo e as condições do serviço permitirem a obtenção e o processamento. A autorização do titular, por si só, não substitui as permissões exigidas pelo YouTube. Os termos restringem downloads e acesso automatizado; as políticas de API também restringem armazenamento e separação de áudio/vídeo. A presença da função no app não comprova autorização da plataforma. Quando a obtenção pela plataforma não for permitida, use um arquivo disponibilizado por uma fonte autorizada.
- **Publicar no canal** usa a YouTube Data API com autorização OAuth do administrador. Essa autorização dá ao app acesso ao canal conectado; não licencia músicas, gravações, letras ou fundos. Contas locais autorizadas publicam nesse canal, não em um canal próprio de cada usuário. Confira o título, a capa, a playlist e a privacidade antes de iniciar.

A publicação começa marcada nos modos Rápido e Detalhado quando há canal e playlist válida no perfil. Desmarcar a opção naquela tarefa impede o envio. A privacidade padrão é **Não listado**: quem tiver o link poderá assistir; isso não equivale a privado nem dispensa direitos autorais. O servidor começa o envio como privado, aplica capa e playlist e então solicita a privacidade escolhida. O Google pode manter restrições em projetos sem auditoria.

Resultados do modo **Legendar vídeo**, incluindo seus MP4, nunca são publicados no YouTube: o bloqueio vale para envio automático, manual e retomadas. Permanecem disponíveis para download, Biblioteca, prévia e Telegram configurado. Vídeos antigos sem origem confirmada também ficam bloqueados na publicação.

O uso pessoal, a ausência de divulgação, a gratuidade e o acesso por VPN não criam autorização para baixar, transformar ou publicar conteúdo protegido. Regras do serviço e direitos autorais são condições independentes. As funções foram preservadas; este texto não certifica que toda forma de uso esteja autorizada.

Referências: [Termos do YouTube](https://www.youtube.com/static?template=terms), [políticas da API](https://developers.google.com/youtube/terms/developer-policies), [privacidade do Google](https://policies.google.com/privacy) e [permissões da conta Google](https://myaccount.google.com/permissions).

O cache mantém todas as execuções da fila atual desse perfil. Abra **Criar → Fila de processamento**, escolha o item e use **Legendas**, **Rápido** ou **Detalhado**. Legendar vídeo oferece **Ajustes**, com visual por execução. A fila concluída permanece disponível até iniciar a próxima fila com uma nova origem ou usar **Apagar cache da fila**. Refazer um item em cache e adicionar durante a execução continuam na mesma fila. Resultados da Biblioteca permanecem. Os arquivos já apagados antes da 12.2 não podem ser recuperados.

## Apagar o cache da fila inteira

Em **Criar → Fila de processamento**, use **Apagar cache da fila** e confirme a limpeza. O botão libera a ação quando todos os seus itens terminaram, foram cancelados ou removidos da execução. Se houver pendentes, aguarde ou remova-os; aguarde a conclusão do cancelamento de uma execução ativa.

A limpeza remove a lista e os arquivos de trabalho de todos os itens do seu perfil, incluindo revisões e versões anteriores. Os resultados salvos na Biblioteca, as mídias permanentes e as publicações no YouTube permanecem disponíveis. Mesmo para administradores, a limpeza afeta somente a própria fila; outras contas são preservadas. Revisões que existiam apenas em cache são descartadas. Em caso de erro, a interface informa a falha e permite repetir a limpeza.

## Refazer um vídeo da fila e corrigir a publicação

1. Abra **Criar → Fila de processamento** e localize a música ou vídeo desejado. A própria lista conserva os itens após a conclusão e oferece os botões compactos em cada linha.
2. Em **Legendas**, confira o áudio daquela execução, altere texto/horários e salve. O texto fica editável antes do término da carga da prévia de áudio e fundo. **Salvar alterações nesta execução** mantém a revisão sem gerar um vídeo; **Salvar e renderizar** adiciona uma revisão à mesma fila.
3. Para mudar o visual ou áudio, use **Rápido** ou **Detalhado**. Ambos restauram as escolhas daquela execução, a letra-guia, o título e os destinos de publicação; a mídia e o fundo anteriores ficam identificados em cache, sem precisar enviar os arquivos outra vez. No Rápido, mudar o perfil administrativo depois da execução não altera os ajustes restaurados; no Detalhado, edite somente os campos necessários. Em Legendar vídeo, **Ajustes** também permite mudar tamanho, posição, cores e idioma embutido sem alterar os padrões administrativos.
4. A playlist do perfil permanece incluída. Para mais destinos, marque **Enviar também para outras playlists** e escolha as adicionais; em novas criações, a opção começa desmarcada.
5. Se existe uma publicação confirmada, **Substituir o vídeo anterior no YouTube** começa marcado. O app mantém sua privacidade, envia o novo vídeo, confirma capa e playlists, e só então remove o anterior. O novo tem outro link, que também atualiza a mensagem do Telegram. Comentários e estatísticas antigos não são transferidos. Desmarque para conservar as duas publicações.

O cache guarda arquivos de trabalho, sem criar um acervo permanente. Após esgotar a fila, a próxima música ou vídeo enviado como uma nova origem inicia outra fila e libera os arquivos antigos. Falhas antes da confirmação da inclusão preservam o cache anterior. Modelos, Biblioteca e dados das outras contas não são apagados.
