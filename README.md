# Sal0 Karaokê

<img src="app/templates/app-icon-v8.png" width="112" alt="Ícone Sal0 Karaokê">

**Produção local de karaokê, instrumentais e vídeos legendados.**

O Sal0 Karaokê é uma aplicação auto-hospedada que transforma áudios e vídeos em materiais prontos para cantar, ensaiar, estudar músicas ou acompanhar a fala com legendas. Reúne separação de voz e instrumental, reconhecimento de fala, sincronização da letra, edição de tempos e renderização em um único fluxo de trabalho acessível pela web e pelo cliente Android.

O processamento multimídia e os modelos de IA são executados na própria instalação, inclusive em ambientes sem GPU. A interface organiza mídias, perfis, filas e resultados, permitindo enviar trabalhos por diferentes dispositivos e acompanhar a execução enquanto o servidor processa. Integrações opcionais com serviços externos ampliam a busca, importação, tradução, entrega e publicação dos resultados.

A aplicação foi pensada para instalações independentes via Docker. As contas e os arquivos permanecem na infraestrutura administrada por quem instala o software. O projeto disponibiliza código e imagens de distribuição, sem operar uma plataforma central de processamento. O tempo de geração e a precisão dependem dos modelos, da mídia e dos recursos disponíveis.

## Para que serve

- **Produzir karaokês personalizados:** isolar o instrumental, manter vozes de apoio quando desejado, sincronizar versos com a gravação e ajustar a aparência do vídeo.
- **Criar legendas para vídeos e áudios** permite transcrever a fala, revisar o texto e baixar a legenda em SRT, com tradução e vídeo legendado opcionais.
- **Preparar materiais de ensaio e estudo:** reutilizar músicas e fundos da Biblioteca, editar a letra-guia e revisar trechos pela posição da reprodução.
- **Organizar produções recorrentes:** manter trabalhos em fila, separar contas e projetos, recuperar resultados para edição e acompanhar o progresso da criação.
- **Distribuir resultados autorizados:** receber notificações e arquivos pelo Telegram, baixar pelo navegador ou pelo Android e publicar karaokês em um canal do YouTube quando a integração estiver configurada.

O reconhecimento automático não substitui a revisão humana. Use mídias e letras que você tenha direito de processar e publicar.


## Documentação

- [Versões publicadas e arquivos de distribuição](https://github.com/Sal0-Apps/Sal0-Karaoke/releases)
- [Histórico de mudanças](RELEASE_NOTES.md)
- [Aparência e temas](APPEARANCE.md)
- [Downloads durante o processamento e conferência da letra](docs/ATUALIZACAO_12_7_3.md)
- [Letra-guia e estabilidade dos versos](docs/ATUALIZACAO_12_7_2.md)
- [CPU e instalação da revisão](docs/HARDWARE.md)
- [Validação das alterações](docs/VALIDACAO_REVISAO.md)

- [Manual completo: recursos e tutoriais](MANUAL.md)
- [Instalação, atualização, backup e operação](DEPLOYMENT.md)
- [Cliente Android: conexão, instalação e compilação](android/README.md)
- [Segurança e comunicação privada de vulnerabilidades](SECURITY.md)
- [Revisões de segurança e limitações](SECURITY_AUDIT.md)
- [Privacidade e serviços externos](PRIVACY.md)
- [Estado e manutenção do projeto](PROJECT_STATUS.md)
- [Direitos de uso e distribuição](LEGAL.md)
- [Componentes, modelos, fontes e imagens de terceiros](THIRD_PARTY_NOTICES.md)
- [Licença do código original](LICENSE)

Dentro da aplicação, o botão **Manual** abre tutoriais curtos, organizados em seções expansíveis para leitura no celular.

## Escolha do modo

| Modo | Quando usar | O que configurar | Resultado |
| --- | --- | --- | --- |
| Rápido | Criar karaokê com o perfil preparado pelo administrador | Música e fundo opcional | MP4 com instrumental e legenda, conforme o perfil global |
| Detalhado | Controlar reconhecimento, versos, visual e revisão | Fonte, perfil, modelo Whisper, letra-guia, fundo e ajustes avançados | MP4 de karaokê; a opção de somente remover vocais gera vídeo instrumental sem legenda |
| Legendar vídeo (SRT) | Transcrever a fala de áudio ou vídeo com Whisper | Fonte, modelo, leitura da fala, VAD, revisão, idioma de destino e opção Apenas legenda | SRT original, tradução opcional e, se solicitado, MP4 legendado |

**Legendar vídeo** transcreve a fala usando o áudio original completo, sem Demucs nem animação de karaokê. Marque **Apenas legenda (SRT)** para pular a criação do vídeo. Por padrão, o aplicativo gera também um MP4 com a imagem original do vídeo ou, para áudio e capas incorporadas, com o fundo escolhido pelo administrador. Em **Ajustes → Legendas dos vídeos → Personalizar legendas**, o administrador define cores, posição, fundo e qual SRT embutir. A tradução tem preferência quando disponível. Cada vídeo na fila guarda seus próprios ajustes e fundo.

O SRT original é salvo antes da tradução. Por padrão, o LibreTranslate detecta o idioma e traduz para português do Brasil (`pt-BR`). Se a tradução falhar, o original permanece disponível e o vídeo, quando solicitado, usa esse arquivo. Baixe os resultados na interface ou na Biblioteca. A duração possível depende dos recursos disponíveis para processamento.

### Configurar e manter a tradução

Em **Ajustes → Tradução das legendas**, salve a URL base da sua instância, a chave de API se exigida, o tempo limite para enviar o SRT completo. Use **Testar e atualizar idiomas** para consultar os idiomas instalados e verificar uma tradução automática para PT-BR. A configuração fica em `/data/output/libretranslate.json`.

O cliente envia o **arquivo SRT completo** à [API oficial `/translate_file`](https://docs.libretranslate.com/api/operations/translate_file/), baixa o resultado e verifica a quantidade e os tempos das legendas antes de disponibilizá-lo. A instância deve permitir tradução de arquivos e ter `pt-BR` instalado. O tempo limite padrão é de 1.800 segundos por requisição, configurável até 7.200 segundos. A API não informa percentual interno de tradução. Erros temporários têm até três tentativas, sempre preservando o original.

O container `libretranslate/libretranslate:latest` pode ser atualizado separadamente pelo CasaOS/Docker; [modelos de idiomas são atualizados no LibreTranslate](https://docs.libretranslate.com/guides/installation/#update). O botão do Karaokê verifica idiomas e testa o envio e download de um SRT, mas não atualiza outro container. Mudanças incompatíveis futuras na API ainda podem exigir correção do cliente.

## Recursos disponíveis

### Entrada e criação

- Envio de um ou vários arquivos, com seleção no aparelho ou arrastar e soltar.
- Áudio: MP3, WAV, FLAC, M4A, AAC, OGG e Opus.
- Vídeo: MP4, MKV, AVI, MOV, WebM e M4V.
- Importação por link autorizado, busca automática no YouTube com miniaturas nos três modos e na Biblioteca, e reutilização de originais já salvos.
- Identificação do título de links na fila, mesmo antes do download. Se a consulta demorar, o título é completado quando os metadados chegam.
- Fundos com vídeo original, cor sólida, imagem, vídeo, arquivo da Biblioteca ou link.
- Fundo surpresa escolhido da coleção preparada pelo administrador.
- Separação local de fontes com Demucs e transcrição com Faster-Whisper.
- Busca opcional de letra-guia, edição manual e aviso quando a busca não encontra resultado.
- A letra-guia confere palavras parecidas no contexto. Substituições precisam de confirmação acústica; uma diferença incerta não apaga a frase reconhecida. Sem guia, o Whisper transcreve normalmente. Horários da LRC não controlam a legenda.
- Separação inteligente de backing vocals, com volume ajustável, preservando as vozes de apoio no instrumental sem remixar a voz principal.
- Perfis de voz, modelos Whisper e opção de transcrever o original ou os vocais separados.

A extensão reconhecida pelo seletor não garante que todo codec seja reproduzido pelo navegador. O servidor depende de FFmpeg e dos decodificadores instalados.

### Legendas e revisão

- Destaque por sílaba, palavra, linha ou frase estática.
- Cor, tamanho e posição do texto.
- Limites de palavras e caracteres por verso; valor zero solicita organização automática.
- Prévia da próxima frase, primeira legenda no início e indicação de trecho instrumental.
- Filtro de fala Silero VAD, quebra por pontuação e perfis salvos por conta.
- Editor de legendas com inclusão de linhas, exclusão, busca textual e navegação pela posição do vídeo ou áudio. Ajuste os tempos de início e fim antes de salvar ou renderizar novamente.
- SRT no idioma original e tradução opcional para português, inglês ou espanhol.
- Resultados originais preservados quando a tradução opcional não pode ser concluída.

Transcrição, tradução e sincronização são estimativas de modelos. A guia ajuda a conferir o reconhecimento, mas não garante uma transcrição perfeita. Revise resultados destinados a publicação, exibição ou acessibilidade.

### Fila, progresso e manutenção

- Uma tarefa de processamento por vez no servidor.
- Até 25 trabalhos ativos por perfil, contando o trabalho em execução.
- Botão **Adicionar novo processo** para abrir os três modos durante o processamento.
- Entradas por arquivo, link ou Biblioteca com opções próprias para cada envio.
- Reordenação de itens aguardando pelo administrador, remoção individual de itens pendentes ou concluídos e remoção programada ao terminar uma execução.
- Cancelamento do processo atual.
- Progresso total em destaque, acompanhado pelo avanço da etapa atual, incluindo preparação e análise separadas no backing-vocal e MP4 do modo SRT. Barras de preparação concluídas não antecipam a conclusão da inferência.
- Um aviso no Telegram ao iniciar cada etapa, sem mensagens repetidas de porcentagem; os arquivos finais continuam sendo entregues.
- Pausa administrativa ao fim de uma etapa, com salvamento dos resultados intermediários.
- Retomada após reiniciar, desde que o mesmo volume e os arquivos da tarefa sejam preservados.
- Conclusão da tentativa de entrega ao Telegram antes do início do próximo trabalho.

Qualquer perfil autenticado pode adicionar tarefas, independentemente do dono da tarefa em execução. Só o administrador altera a ordem. Cada perfil vê seus itens e recebe somente suas notificações e resultados; a administração acompanha todos. Itens concluídos ou cancelados podem permanecer no histórico da fila até serem removidos. A remoção individual preserva os resultados salvos na Biblioteca. Percentuais de progresso não representam uma previsão exata do tempo restante.

### Biblioteca e contas

- **Resultados** primeiro, com ordenação do mais recente para o mais antigo e identificação da conta responsável para a administração.
- Seções recolhíveis de Biblioteca, com preferências de abertura da fila, do último resultado e dos Resultados lembradas por perfil no navegador. Projetos preservados podem ser reabertos para edição de legendas.
- Miniaturas de vídeo com frame escurecido e título; cartões de título para SRT.
- Grade compacta de resultados no PC e seleção discreta para excluir vários arquivos ou todos os itens de uma categoria, com confirmação e identificação por perfil.
- Uploads e importações opcionais por URL.
- Reutilização, visualização, renomeação e exclusão, conforme o tipo de item.
- Download de MP4 e SRT em Resultados.
- Visualização com controles para avançar ou voltar dez segundos.
- Contas locais com sessão, senhas protegidas por hash e diretórios separados.
- Administrador com acesso às mídias e aos resultados das contas sob sua gestão.
- Configuração administrativa dos modelos, do Modo Rápido, da coleção de fundos e dos usuários.
- Atualização administrativa do mecanismo de importação `yt-dlp`, persistida em `/data`.
- Download administrativo de diagnóstico.

### Telegram e Android

Novos vídeos incluem uma capa em uma abertura silenciosa adicional de três segundos, independente do tempo do conteúdo. O áudio, a imagem e as legendas do karaokê começam juntos após a abertura. O modo SRT preserva os tempos de fala e os silêncios, sem essa abertura. Vídeos antigos não são reeditados automaticamente. A geração usa os [filtros locais do FFmpeg](https://ffmpeg.org/ffmpeg-filters.html), sem serviço externo de imagens.

Refazer um item da fila preserva a origem, as análises compatíveis, os ajustes e a revisão manual. Legendagem, tradução e vídeo são gerados novamente para a nova execução, que permanece na mesma fila. A retomada de uma tarefa pausada continua preservando suas etapas concluídas. O cache por perfil só é liberado quando uma nova origem é aceita após a conclusão de todos os itens pendentes; os resultados salvos na Biblioteca permanecem.

Cada conta pode configurar seu bot e destinatário. Por padrão, assim que a tradução termina, o grupo recebe o arquivo SRT traduzido e os links de download disponíveis, antes da renderização. Em **Apenas legenda (SRT)**, se a tradução estiver desativada ou falhar, o grupo recebe o SRT original. Quando há vídeo, a mensagem final inclui o MP4 compactado e os links para os arquivos completos. As opções de anexo e links ficam em **Telegram → Só legendar**. Qualquer pessoa com o link e acesso ao endereço do aplicativo pode baixar o arquivo sem entrar na conta.

Em **Ajustes → Telegram**, salve o token e o Chat ID e use **Verificar conexão** ou **Enviar mensagem de teste** pelo celular. O painel mostra confirmação e ações para corrigir falhas de token, destino, permissão e rede; salvar credenciais não comprova entrega. Avisos e resultados seguem a ordem do destino e respeitam pausas temporárias do Telegram.

Quando o vídeo excede o limite adotado pelo envio, o servidor tenta criar uma prévia compactada apenas para o Telegram. O original salvo permanece intacto. Falhas de rede, limites da API e erros de compressão podem impedir o anexo; o envio direto não é garantido para toda mídia.

No Android, **Configurações do app** fica na faixa inferior, inclusive quando o servidor está offline. Ela permite alterar Wi-Fi e endereços de conexão. Os recursos de criação e Telegram são configurados na aba **Ajustes** da página. Os downloads vão para a pasta **Downloads**, com tratamento de nomes UTF-8 e sufixos para evitar sobrescritas.

## Publicação no YouTube

O administrador conecta ou reconecta o canal em **Ajustes → Canal e publicação no YouTube → Reconectar canal pelo celular**. O servidor mostra um código; a aprovação acontece em `google.com/device`, no navegador do celular, mesmo ao acessar o app pelo endereço externo ou VPN. Na primeira configuração, cadastre uma credencial Google do tipo **TVs e dispositivos com entrada limitada**, pelo próprio painel. As próximas reconexões reutilizam essa credencial. O assistente de computador permanece como alternativa. Consulte o [tutorial de conexão](MANUAL.md#conectar-ou-reconectar-o-canal-pelo-celular).

Em **Ajustes → Downloads do YouTube**, o administrador pode testar links e importar uma sessão em TXT ou JSON. O Sal0 tenta o acesso público, usa a sessão salva quando necessário e preserva as atualizações de sessão recebidas do YouTube. O mecanismo de download pode ser atualizado pelo painel.

Para publicar, o Sal0 renova a autorização do canal em segundo plano, mesmo com o painel fechado. Em caso de falha temporária na renovação, tenta novamente e retoma os envios afetados. Se o Google revogar a autorização ou o YouTube exigir confirmação de login, será necessário confirmar o acesso correspondente. Consulte o [manual](MANUAL.md).

Em **Playlist de cada usuário**, a administração define uma playlist válida para cada conta. A playlist do administrador fica em **Padrões de publicação do administrador**. Com o canal conectado e uma playlist definida no perfil, **Publicar no YouTube** começa marcado para todos os usuários, inclusive contas novas e configurações antigas, e a publicação automática usa **Não listado**. A playlist do perfil é obrigatória: sem ela, a interface e o servidor bloqueiam a publicação. Nos modos Rápido e Detalhado, a playlist do perfil é sempre incluída. **Enviar também para outras playlists** começa desmarcado e permite escolher destinos adicionais naquele canal para o vídeo. O envio continua opcional por vídeo: desmarcado, nada é publicado. Título e capa automática ficam definidos antes da publicação. Vídeos prontos também podem ser publicados pelo painel administrativo, com outra privacidade escolhida explicitamente. O [manual](MANUAL.md#youtube-e-publicação-por-usuário) explica configuração e falhas comuns.

## Início rápido com Docker

Consulte [VERSION](VERSION) e as [versões publicadas](https://github.com/Sal0-Apps/Sal0-Karaoke/releases) para escolher uma versão fixa. O título e o rodapé da página mostram apenas o nome da aplicação. A versão do servidor pode ser consultada no Manual; a versão do APK aparece nas configurações nativas.

Crie um arquivo `compose.yaml`:

```yaml
services:
  karaoke-app:
    image: ghcr.io/sal0-apps/sal0-karaoke:12.8.7
    container_name: karaoke-app
    ports:
      - "7885:7860"
    volumes:
      - ./data:/data
    restart: unless-stopped
```

Execute no diretório do arquivo:

```bash
mkdir -p data
docker compose pull
docker compose up -d
```

Abra `http://localhost:7885` no servidor. Em outro dispositivo, use o endereço do servidor na rede e a porta publicada. Crie o administrador antes de disponibilizar a instalação a outras pessoas.

Para acompanhar automaticamente a tag de distribuição mais recente, use `ghcr.io/sal0-apps/sal0-karaoke:latest`. Alterar a tag exige baixar a imagem e recriar o container; apenas reiniciar não atualiza a imagem. Leia o [procedimento de pausa e atualização](DEPLOYMENT.md#atualizar-com-uma-tarefa-em-andamento).

## Uso responsável

O software é uma ferramenta. O usuário e o operador são responsáveis por cumprir a legislação aplicável, os direitos autorais, os direitos de imagem e os termos dos serviços utilizados.

O repositório não distribui músicas, vídeos ou letras comerciais e não incentiva pirataria. A existência de um importador não autoriza baixar, transformar, traduzir, exibir ou redistribuir conteúdo de terceiros. Use material próprio, em domínio público, sob licença compatível ou com autorização.

Consulte [LEGAL.md](LEGAL.md) para os cuidados relativos a serviços externos, modelos, imagens e distribuição de binários.

A leitura de áudio para o Whisper usa o FFmpeg instalado no servidor, com conversão para mono a 16 kHz. Isso evita incompatibilidades de abertura de arquivos no PyAV. Em caso de falha, repita a tarefa usando o cache disponível para aproveitar as faixas já separadas.

Resultados do modo SRT, incluindo o MP4 criado para áudio, nunca são enviados ao YouTube, nem automaticamente nem manualmente. A publicação aceita somente karaokês com origem confirmada.

## Uso do YouTube em uma instalação local

As funções de pesquisa, importação por link e publicação no canal continuam disponíveis e têm papéis diferentes:

- **Pesquisar** consulta o YouTube para localizar vídeos e exibir título, canal e miniatura. Isso não concede direitos sobre o conteúdo.
- **Importar por link** usa `yt-dlp` para obter a mídia escolhida. Use somente quando os direitos do conteúdo e as condições do serviço permitirem a obtenção e o processamento. A autorização do titular, por si só, não substitui as permissões exigidas pelo YouTube. Os termos restringem downloads e acesso automatizado; as políticas de API também restringem armazenamento e separação de áudio/vídeo. A presença da função no app não comprova autorização da plataforma. Quando a obtenção pela plataforma não for permitida, use um arquivo disponibilizado por uma fonte autorizada.
- **Publicar no canal** usa a YouTube Data API com autorização OAuth do administrador. Essa autorização dá ao app acesso ao canal conectado; não licencia músicas, gravações, letras ou fundos. Contas locais autorizadas publicam nesse canal, não em um canal próprio de cada usuário. Confira o título, a capa, a playlist e a privacidade antes de iniciar.

A publicação começa marcada nos modos Rápido e Detalhado quando há canal e playlist válida no perfil. No modo Rápido, a letra-guia fica acima de **Personalizar**, que reúne os ajustes de publicação, playlists e título. Desmarcar a opção naquela tarefa impede o envio. A privacidade padrão é **Não listado**: quem tiver o link poderá assistir; isso não equivale a privado nem dispensa direitos autorais. O servidor começa o envio como privado, aplica capa e todas as playlists escolhidas e então confirma a privacidade. Ao refazer um item publicado, a opção de substituição mantém a privacidade anterior e só remove o vídeo antigo depois dessas confirmações. O YouTube gera um novo endereço; o arquivo do vídeo anterior não pode ser trocado mantendo o link. Comentários e estatísticas do anterior não migram. O Google pode manter restrições em projetos sem auditoria.

Resultados do modo **Legendar vídeo**, incluindo seus MP4, nunca são publicados no YouTube: o bloqueio vale para envio automático, manual e retomadas. Permanecem disponíveis para download, Biblioteca, prévia e Telegram configurado. Vídeos antigos sem origem confirmada também ficam bloqueados na publicação.

O uso pessoal, a ausência de divulgação, a gratuidade e o acesso por VPN não criam autorização para baixar, transformar ou publicar conteúdo protegido. Regras do serviço e direitos autorais são condições independentes. As funções foram preservadas; este texto não certifica que toda forma de uso esteja autorizada.

Referências: [Termos do YouTube](https://www.youtube.com/static?template=terms), [políticas da API](https://developers.google.com/youtube/terms/developer-policies), [privacidade do Google](https://policies.google.com/privacy) e [permissões da conta Google](https://myaccount.google.com/permissions).

## Suporte

Issues sobre bugs críticos são bem-vindas quando não contêm dados privados. Vulnerabilidades devem ser comunicadas pelo procedimento de [SECURITY.md](SECURITY.md), sem publicação de detalhes exploráveis em Issues.

A manutenção é mínima. Não há SLA, garantia de respostas rápidas, revisão de todos os pull requests ou novas funcionalidades. A [auditoria](SECURITY_AUDIT.md) registra achados e limites conhecidos; disponibilizar o código publicamente não equivale a certificar a segurança de uma instalação.

## Como funciona a renderização

Quando um vídeo de fundo decorativo é maior que a música, o início do trecho é escolhido aleatoriamente a cada nova renderização, cabendo a música inteira até o fim do fundo. Vídeos curtos continuam em loop. O vídeo original da música mantém o início e a sincronização. O Whisper mede o canto; a guia ajuda a conferir o texto, com substituições verificadas pelo alinhamento acústico.

### Exibição das frases e animação

Pausas, pontuação e versos confirmados da guia organizam o texto. Limites de palavras e caracteres controlam a quebra visual. Verso e prévia usam posições fixas, e o destaque segue os tempos das palavras. A apresentação da 12.7 mantém o verso legível nas pausas curtas entre palavras; os controles de prévia, primeira linha visível e intervalos instrumentais seguem suas configurações existentes. O modo por palavras mantém sua transição de cor. Refazer recria o visual com as regras atuais, reaproveitando a análise compatível.

### Whisper com conferência da letra-guia


A letra-guia confere palavras e frases parecidas, sem preencher versos ou eliminar trechos por ausência de correspondência. Mudanças lexicais automáticas precisam explicar melhor o áudio completo da janela; caso contrário, o trecho reconhecido permanece para revisão. A apresentação voltou à 12.7: o verso fica legível entre as palavras, com os mesmos estilos, prévias e controles de instrumental. Tempos de LRC não deslocam o canto. O modelo Whisper escolhido e a gravação são preservados. Refaça vídeos antigos para aplicar a correção; revisões manuais continuam prioritárias. Veja [comportamento e limites da correção](docs/ATUALIZACAO_12_7_2.md).

Downloads novos selecionam o melhor vídeo e áudio disponíveis no YouTube, sem teto de 1080p, inclusive para fundos. Isso pode aumentar o espaço e o tempo necessários. Os arquivos já em cache não ganham qualidade retroativamente; para substituir um download antigo, solicite novamente o link. A separação trabalha em PCM float32 a 44,1 kHz, a cópia de análise Whisper usa PCM float32 mono a 16 kHz e o vídeo exporta AAC a 320 kbps. A precisão máxima do Whisper é aplicada ao modelo escolhido, com maior custo em CPU/RAM. Mais precisão numérica e qualidade de origem não garantem transcrição perfeita nem restauram detalhes ausentes na fonte. O cache da análise é preservado entre tarefas compatíveis, incluindo letras sincronizadas e SRT; a revisão e a renderização continuam independentes.


## Licença

O código original permanece sob [MIT](LICENSE), permitindo uso, estudo, modificação e redistribuição com preservação dos avisos exigidos. Bibliotecas, modelos, fontes, imagens e executáveis de terceiros mantêm suas próprias condições. Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

Parte da organização [Sal0 Apps](https://github.com/Sal0-Apps), dedicada a ferramentas auto-hospedadas de criação multimídia, automação e administração de serviços.
