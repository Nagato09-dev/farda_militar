// Eventos: f=fase (t treino, r rotina, f folga, c carta, m missão, k carreira) | p=só Vida Difícil | n=não aparece na Vida Difícil
// o = [escolha, resultado, efeitos]  (sa saúde, fa fadiga, mo moral, es estresse, pe pelotão, ds disciplina, fm família, di dinheiro)
const EV=[
{id:"agua",f:"t",c:"agua",t:"Madrugada na água",x:"3h da manhã. O pelotão inteiro está dentro de um açude gelado, água até o peito. Os dentes batem sozinhos. Ao seu lado, o recruta Lima está roxo e tremendo, olhando para o chão.",o:[
["Aguentar calado","Passou. O corpo lembra do frio por dias, mas você aprendeu onde fica o seu limite.",{sa:-8,ds:6,fa:15,mo:3}],
["Pedir para sair","O instrutor anota seu nome. Ninguém diz nada, mas você sente os olhares.",{mo:-10,ds:-8,es:8,pe:-5}],
["Segurar o Lima e avisar o instrutor","Vocês dois pagam caro, mas o Lima não esquece. O instrutor mandou os dois sair.",{sa:-10,pe:12,mo:4,fa:10}]]},
{id:"rancho",f:"t",c:"rancho",t:"A comida virou",x:"O almoço de campanha ficou o dia inteiro no sol. O arroz tem cheiro azedo. Você não come desde ontem e o instrutor avisou: quem não comer, não descansa.",o:[
["Comer assim mesmo","Horas depois, a barriga cobra. Você passa a noite no banheiro.",{sa:-12,fa:8}],
["Ficar sem comer","A fome pesa na marcha da tarde.",{fa:14,mo:-6,sa:-3}],
["Trocar a ração com um colega","Você divide o que não estragou. Em campo, isso vira laço.",{pe:9,fa:4,mo:2}]]},
{id:"marcha",f:"t",c:"marcha",t:"Marcha forçada",x:"Vinte e cinco quilômetros com mochila e fuzil, sob sol forte. Suas botas abriram bolhas. Na frente, um soldado cai de joelhos e não levanta mais.",o:[
["Seguir no ritmo","Você chega. Os pés sangram dentro da bota.",{sa:-6,fa:20,ds:5}],
["Carregar a mochila dele por um trecho","O peso quase te derruba, mas o pelotão viu.",{sa:-8,fa:25,pe:14,mo:3}],
["Sair da fila e pedir enfermaria","Você é atendido, e carimbado como fraco.",{sa:2,mo:-8,pe:-6,ds:-5}]]},
{id:"sono",f:"t",c:"guarda",t:"Guarda sem dormir",x:"Terceira noite seguida de sono picotado. Na guarda, às 4h, seus olhos fecham sozinhos. Dormir em serviço é falta grave.",o:[
["Beliscar o braço e aguentar","Você fica acordado, mas amanhã o cansaço aparece.",{fa:18,es:6,ds:3}],
["Cochilar encostado na parede","O sargento de dia passa. Uma prisão de fim de semana, e o respeito vai embora.",{ds:-12,mo:-8,es:10}],
["Pedir ao colega para te cobrir","Ele aceita. Agora você deve um favor.",{pe:5,fa:8,ds:-3}]]},
{id:"coletiva",f:"t",c:"q",t:"Punição coletiva",x:"Um recruta esqueceu o cadeado do armário. O instrutor manda a tropa fazer flexões até a falha, todos juntos. Os braços tremem, e o culpado chora.",o:[
["Fazer em silêncio","A raiva é com o sistema, não com o colega. Você termina sem forças.",{fa:15,sa:-3,ds:4}],
["Xingar o colega","Alívio rápido. Depois, a vergonha.",{pe:-8,es:-3,mo:-3}],
["Incentivar o colega a continuar","Ele termina e agradece depois.",{pe:10,fa:15,mo:3}]]},
{id:"abuso",f:"t",c:"q",t:"Passou do limite",x:"À noite, um instrutor humilha um recruta já no chão, em frente a todos, e manda que ele repita a ofensa a si mesmo. Não é treino. Todo mundo percebe.",o:[
["Registrar a denúncia depois com a ouvidoria","Demora, e há risco. Mas alguém te ouviu e a conduta foi apurada.",{es:12,ds:3,pe:8,mo:4}],
["Ficar quieto","Você se protege. A cena volta à noite.",{es:10,mo:-8}],
["Confortar o recruta depois","Um gesto simples. Ele diz que nunca vai esquecer.",{pe:12,mo:5,es:4}]]},
{id:"mata",f:"t",c:"mata",t:"Quatro dias de chuva na mata",x:"No acampamento, a barraca alagou, o fogão não acende e os insetos não deixam dormir. O coturno nunca mais seca.",o:[
["Improvisar um abrigo para a equipe","Um poncho e muita lama. Todos dormem melhor.",{pe:10,fa:10,ds:4}],
["Guardar o que sobrou e aguentar","Você sobrevive, sozinho.",{fa:15,mo:-5,sa:-4}],
["Reclamar com o monitor","Ele diz que reclamar não cabe em campanha.",{ds:-3,es:6}]]},
{id:"rot",f:"r",rep:1,c:"q",t:"Faxina de sábado",x:"Sábado, 6h. Pátio, banheiro e alojamento. Quem terminar primeiro pode sair, quem for pego sentado limpa de novo.",o:[
["Trabalhar sério","Termina e ninguém reclama.",{fa:8,ds:4}],
["Enrolar","Você ganha tempo, mas o cabo vê.",{ds:-5,fa:-3}],
["Ajudar o mais lento","O grupo sai junto.",{pe:7,fa:7}]]},
{id:"tiro",f:"r",rep:1,c:"tiro",t:"Estande de tiro",x:"Dia de tiro. Alvos a 200 metros e um instrutor parado atrás de você. Seu dedo transpira.",o:[
["Respirar e atirar com calma","Boa pontuação. Respeito discreto.",{ds:5,mo:4,es:-3}],
["Atirar rápido para acabar","Resultado fraco.",{ds:-3,es:3}],
["Pedir para repetir","O instrutor deixa, mas anota.",{mo:2,ds:2,fa:4}]]},
{id:"emprest",f:"r",rep:1,c:"aloj",t:"Empréstimo",x:"Um colega com a mãe doente pede R$ 80 emprestados. Ele jura que paga no dia do soldo.",o:[
["Emprestar","Ele paga só no mês seguinte, mas agradece de verdade.",{di:-80,pe:10,mo:3}],
["Dizer que não tem","A mentira pesa.",{pe:-4,mo:-2}],
["Emprestar metade","Uma solução honesta.",{di:-40,pe:5}]]},
{id:"febre",f:"r",rep:1,c:"aloj",t:"Febre escondida",x:"Um colega esconde que está com febre alta e dores no corpo para não perder a folga. Você percebe que ele está pior.",o:[
["Levá-lo à enfermaria","Ele fica com raiva, mas era dengue. A decisão foi certa.",{pe:6,ds:3,es:3}],
["Dar um remédio e deixar quieto","Ele piora de noite.",{es:12,mo:-6,pe:-3}],
["Avisar o sargento","O sargento resolve, mas você virou X-9 para alguns.",{pe:-5,ds:5}]]},
{id:"ordem",f:"r",rep:1,c:"q",t:"Ordem estranha",x:"Um sargento pede que você assine um relatório de serviço que não foi feito. 'É só formalidade', ele diz.",o:[
["Assinar","Fica tudo certo, e uma sensação ruim.",{ds:-6,es:6,mo:-4}],
["Recusar educadamente","Ele fecha a cara. Mas você dorme em paz.",{ds:4,es:5,pe:-2}],
["Procurar o oficial responsável","Arriscado, e justo.",{ds:6,es:10,mo:2}]]},
{id:"deserta",f:"r",cond:g=>g.mo<50&&g.es>35,c:"guarda",t:"A porta do portão",x:"Três da manhã. Você pensa em sair sem ninguém ver e não voltar. O portão dos fundos está sem fiscal.",o:[
["Sair e não voltar","Você some. Alguns dias depois, a PE te encontra e você assina o termo de deserção.",{fl:{des:1}}],
["Voltar para o alojamento","Você respira fundo. Amanhã ainda vai doer.",{es:5,mo:2}],
["Falar com o sargento de dia","Foi a primeira vez que alguém perguntou como você estava de verdade.",{es:-12,mo:8,pe:4}]]},
{id:"folga",f:"f",n:1,c:"cidade",t:"Folga de fim de semana",x:"Você ganhou a folga. O ônibus sai às 7h.",o:[
["Ir para casa","Abraços, almoço feito pela família. Voltar dói um pouco.",{di:-60,fm:12,mo:10,fa:-15}],
["Estudar na biblioteca","Seu futuro agradece.",{fa:-10,ds:3,mo:3}],
["Dormir o fim de semana","O corpo pede.",{fa:-30,sa:5}]]},
{id:"folgad",f:"f",p:1,c:"aloj",t:"Folga sem lugar pra ir",x:"Quase todo mundo vai para casa. O alojamento fica quase vazio. Você não tem ninguém esperando.",o:[
["Ficar no alojamento","Silêncio demais, até demais.",{fa:-20,mo:-6,es:3}],
["Andar pela cidade","Praça, padaria, ônibus. Você finge pertencer.",{di:-25,mo:4}],
["Fazer um bico no domingo","Dinheiro curto e braço cansado.",{di:90,fa:12,mo:2}]]},
{id:"natal",f:"f",p:1,c:"rancho",t:"Natal no quartel",x:"24 de dezembro. A tropa que ficou monta uma ceia com o que tem. Ninguém aqui é família, mas é o que tem.",o:[
["Participar","Você ri pela primeira vez em semanas.",{mo:10,pe:10,es:-6}],
["Ficar sozinho","A noite demora.",{mo:-8,es:6}],
["Fazer a guarda de bom grado","O comandante agradece. A solidão também.",{ds:6,mo:-3,pe:3}]]},
{id:"carta",f:"c",n:1,c:"carta",t:"Carta de casa",x:"Chegou carta da sua mãe. Ela está doente e o remédio não cabe no orçamento. No fim, diz que está tudo bem.",o:[
["Mandar dinheiro","O soldo diminui, o coração alivia.",{di:-150,fm:10,mo:6}],
["Pedir dispensa para ir vê-la","Você vai por poucos dias. Só ver o rosto dela vale.",{fm:15,mo:6,ds:-4,fa:-8}],
["Fingir que não leu","Você segue em frente com o peso.",{fm:-8,es:8}]]},
{id:"cartad",f:"c",p:1,c:"carta",t:"Uma carta com o seu nome",x:"O furriel entrega um envelope. É do antigo abrigo onde você cresceu, a cuidadora escreveu poucas linhas. Primeira carta que você recebe na vida.",o:[
["Responder na mesma noite","Escrever é difícil. Você manda.",{mo:10,es:-6,fa:5}],
["Guardar sem responder","Está no seu armário, lacrada.",{mo:2,es:3}],
["Ler para um colega","Pela primeira vez alguém sabe quem você é.",{pe:10,mo:8}]]},
{id:"front",f:"m",c:"fronteira",t:"Pelotão Especial de Fronteira",x:"Você é designado para o Alto Rio Negro, perto de São Gabriel da Cachoeira (AM). Três dias de barco até o posto. Sem sinal, sem mercado, e uma comunidade indígena vizinha precisa de atendimento médico.",o:[
["Escoltar a equipe de saúde","Vê um Brasil que quase ninguém vê.",{fa:15,mo:8,pe:6,es:-4}],
["Ficar no posto e cumprir a rotina","A quietude pesa.",{fa:5,mo:-4,ds:4}],
["Pedir transferência","Pedido negado. Você fica.",{es:8,ds:-3}]]},
{id:"enchente",f:"m",c:"rio",t:"Enchente no Rio Grande do Sul",x:"A cidade está debaixo d'água. O pelotão foi acionado para resgatar famílias em barcos. Há idosos em telhados, crianças com frio, animais nadando.",o:[
["Entrar no barco e resgatar","Doze horas sem parar. Você vê o rosto de cada pessoa salva.",{fa:25,sa:-5,mo:8,pe:6,es:8}],
["Organizar o abrigo","Cobertores, água, listas de nomes. Trabalho invisível e essencial.",{fa:15,pe:8,mo:6,ds:5}],
["Congelar diante do que vê","Seu colega te puxa pelo braço. Depois, ninguém comenta.",{es:15,mo:-8,pe:3}]]},
{id:"glo",f:"m",c:"cidade",t:"GLO no Rio de Janeiro",x:"O Exército foi chamado para apoiar a segurança pública durante um evento. Você faz patrulha ostensiva, com orientações rígidas sobre regras de engajamento.",o:[
["Seguir o protocolo","Turno longo, sem incidentes. Você volta cansado.",{fa:15,ds:6,es:6}],
["Conversar com moradores","Alguns te recebem bem, outros desviam o olhar.",{mo:3,es:4,pe:3}],
["Questionar uma ordem dúbia","Pode ser corajoso ou imprudente.",{ds:-2,es:10,mo:3}]]},
{id:"acolhida",f:"m",c:"fronteira",t:"Operação Acolhida",x:"Em Pacaraima (RR), famílias venezuelanas chegam cansadas e com fome. O Exército ajuda em triagem, abrigo e logística.",o:[
["Ajudar no acolhimento das famílias","Cansativo, humano, difícil de explicar depois.",{fa:18,mo:9,pe:5,es:5}],
["Trabalhar na logística de ração","O trabalho de bastidor segura a operação.",{fa:12,ds:6}],
["Pedir revezamento","Você se prejudica, mas se cuida.",{es:-6,ds:-3,fa:-6}]]},
{id:"curso",f:"k",c:"aloj",t:"Curso de formação",x:"Você tem uma vaga em curso de cabo ou sargento. As provas são duras e as noites são curtas.",o:[
["Estudar todas as noites","Você passa bem, e acaba exausto.",{ds:10,fa:20,mo:4,sa:-3}],
["Estudar o básico","Passa raspando.",{ds:3,fa:8}],
["Deixar para a próxima turma","Você segue, mas o tempo passa.",{ds:-4,mo:-3}]]},
{id:"transf",f:"k",c:"marcha",t:"Transferência",x:"Chegou o aviso: você foi transferido para uma unidade em outro estado. Quinze dias para se mudar, com cidade nova e pessoas novas.",o:[
["Aceitar e ir","Recomeço, outra cidade, outro clima.",{mo:-3,es:6,ds:3,pe:-6}],
["Pedir permuta","Dá certo, a um custo.",{di:-200,es:4}],
["Aproveitar para recomeçar","Novo lugar, novo você.",{mo:5,pe:3,fa:10}]]}
];
