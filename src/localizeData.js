import { destinationDetailTranslations } from './data/destinationDetailTranslations.js';

const destinationContent = {
  cristo_rei: {
    id: {
      summary: 'Patung ikonik 27 m di Cape Fatucama dengan panorama Dili, Selat Wetar, dan Atauro.',
      transportNote: 'Bisa diakses dari pusat Dili dengan taksi, kendaraan pribadi, atau transportasi lokal ke arah Areia Branca lalu berjalan kaki.',
      estimatedCost: 'Gratis masuk; $0.25 microlet atau $5 taksi',
    },
    tet: {
      summary: 'Estatua ikonika 27 m iha Cabo Fatucama ho vista panoramic ba Dili, Estreitu Wetar no Atauro.',
      transportNote: 'Pode acesso husi centro Dili ho taxi, karu privada ka transporte lokal ba Areia Branca no laas toos.',
      estimatedCost: 'Tama gratis; $0.25 microlet ka $5 taxi',
    },
    pt: {
      summary: 'Estátua icónica de 27 m no Cabo Fatucama, com vistas sobre Díli, Estreito de Wetar e Atauro.',
      transportNote: 'Acessível a partir do centro de Díli por táxi, veículo privado ou transporte local em direção a Areia Branca, seguido de caminhada.',
      estimatedCost: 'Entrada gratuita; $0.25 microlet ou $5 táxi',
    },
  },
  resistance_museum: {
    id: {
      summary: 'Arsip & Museum Perlawanan Timor Leste yang mendokumentasikan perjuangan kemerdekaan selama 24 tahun.',
      transportNote: 'Terletak di Rua UNPAZ pusat Dili. Dapat dicapai dengan berjalan kaki atau Microlet #01, #02, #10.',
      estimatedCost: 'Biaya masuk $1 USD (Dewasa)',
    },
    tet: {
      summary: 'Arpuz & Museu Rezisténsia Timorense ne\'ebé hatudu istória funu ukun rasik an dumante tinan 24.',
      transportNote: 'Iha Rua UNPAZ centro Dili. Laas toos ka sa\'e Microlet #01, #02, #10.',
      estimatedCost: 'Suku tama $1 USD (M\'boot)',
    },
    pt: {
      summary: 'Arquivo & Museu da Resistência Timorense sobre a luta de 24 anos pela independência nacional.',
      transportNote: 'Localizado na Rua UNPAZ no centro de Díli. Acessível a pé ou por Microlet #01, #02, #10.',
      estimatedCost: 'Taxa de entrada $1 USD (Adultos)',
    },
  },
  santa_cruz_cemetery: {
    id: {
      summary: 'Situs peringatan bersejarah Pembantaian Santa Cruz 1991, titik balik penting dalam sejarah kemerdekaan Timor-Leste.',
      transportNote: 'Dapat dicapai dengan Microlet #03 atau #10 dari pusat Dili ($0.25 USD) atau taksi ($3 USD).',
      estimatedCost: 'Gratis masuk; donasi sukarela',
    },
    tet: {
      summary: 'Fatin memoriál istóriku Masakre Santa Kruz 1991, faktu boot iha istória ukun rasik an Timor-Leste.',
      transportNote: 'Sa\'e Microlet #03 ka #10 husi centro Dili ($0.25 USD) ka taxi ($3 USD).',
      estimatedCost: 'Tama gratis; donasaun livre',
    },
    pt: {
      summary: 'Local de memória histórico do Massacre de Santa Cruz de 1991, um ponto de viragem na história da independência.',
      transportNote: 'Acessível por Microlet #03 ou #10 a partir do centro de Díli ($0.25 USD) ou táxi ($3 USD).',
      estimatedCost: 'Entrada gratuita; doação opcional',
    },
  },
  areia_branca: {
    id: {
      summary: 'Area pantai pasir putih populer di timur pusat Dili, dekat Cape Fatucama dan Cristo Rei.',
      transportNote: 'Bisa dicapai dari pusat Dili dengan taksi, kendaraan pribadi, atau Microlet 12 ke arah Areia Branca dan Cristo Rei.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Área tasi-ibun kuru kabuk populár iha loro-sa\'e sentru Dili, besik Cabo Fatucama no Cristo Rei.',
      transportNote: 'Bele asesu husi sentru Dili ho taxi, karreta privadu, ka Microlet 12 ba Areia Branca no Cristo Rei.',
    },
    pt: {
      summary: 'Zona popular de praia de areia branca a leste do centro de Díli, perto do Cabo Fatucama e Cristo Rei.',
      transportNote: 'Acessível a partir do centro de Díli por táxi, veículo privado ou Microlet 12 em direção a Areia Branca e Cristo Rei.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  tais_market: {
    id: {
      summary: 'Area pasar di Dili yang dikenal dengan kain tais tradisional, suvenir, dan produk kerajinan lokal.',
      transportNote: 'Bisa dicapai dengan berjalan kaki, taksi, atau microlet Dili tergantung titik awal.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Área merkadu iha Dili ne\'ebé koñesidu ho tais tradisionál, suvenir, no produtu artesanál lokal.',
      transportNote: 'Bele asesu ho la\'o ain, taxi, ka microlet Dili tuir pontu komesa.',
    },
    pt: {
      summary: 'Área de mercado em Díli conhecida pelos têxteis tradicionais tais, lembranças e artesanato local.',
      transportNote: 'Acessível a pé, de táxi ou por microlet de Díli, dependendo do ponto de partida.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  atauro_island: {
    id: {
      summary: 'Pulau di utara Dili yang dikenal dengan terumbu, diving, snorkeling, pantai, hiking, dan wisata komunitas.',
      transportNote: 'Pergi ke Pelabuhan Dili, lalu lanjut dengan feri publik, speed boat, atau kapal yang diatur. Jadwal bisa berubah dan harus dicek sebelum berangkat.',
      estimatedCost: 'Feri publik sering dilaporkan sekitar 5 USD sekali jalan; speed boat lebih mahal dan tergantung cuaca',
    },
    tet: {
      summary: 'Illa iha norte Dili ne\'ebé koñesidu ho rekifi, mergulhu, snorkeling, tasi-ibun, haleu-monte, no turizmu komunidade.',
      transportNote: 'Bá Portu Dili, hafoin kontinua ho ferry publiku, boat lalais, ka barka arranjadu. Horariu bele muda no tenke verifika antes de sai.',
    },
    pt: {
      summary: 'Ilha a norte de Díli conhecida por recifes, mergulho, snorkeling, praias, caminhadas e turismo comunitário.',
      transportNote: 'Vá ao Porto de Díli e continue por ferry público, lancha rápida ou barco combinado. Os horários podem mudar e devem ser confirmados antes da viagem.',
      estimatedCost: 'O ferry público é frequentemente reportado em cerca de 5 USD por trajeto; lanchas rápidas custam mais e dependem do tempo',
    },
  },
  mount_manucoco: {
    id: {
      summary: 'Titik tertinggi di Pulau Atauro, dengan hutan pegunungan tropis dan pemandangan pulau.',
      transportNote: 'Naik feri atau kapal dari Dili ke Atauro, lalu atur pemandu lokal dari desa-desa pulau menuju Mount Manucoco.',
      estimatedCost: 'Sedang hingga tinggi tergantung kapal, pemandu, dan menginap',
    },
    tet: {
      summary: 'Pontu aas liu iha Illa Atauro, ho ai-fuan foho tropikál no vista illa.',
      transportNote: 'Sa\'e ferry ka barka husi Dili ba Atauro, hafoin arranja guia lokal husi suku illa nian ba Mount Manucoco.',
    },
    pt: {
      summary: 'Ponto mais alto da Ilha de Atauro, com floresta tropical de montanha e miradouros da ilha.',
      transportNote: 'Apanhe ferry ou barco de Díli para Atauro e organize guia local nas aldeias da ilha até ao Monte Manucoco.',
      estimatedCost: 'Médio a alto dependendo de barco, guia e pernoita',
    },
  },
  atauro_reefs: {
    id: {
      summary: 'Area terumbu di sekitar Atauro dengan karang, ikan karang, nudibranch, dan biota laut lain untuk snorkeling dan diving.',
      transportNote: 'Naik feri atau kapal dari Dili ke Atauro, lalu atur snorkeling atau diving secara lokal di sekitar Beloi atau area terumbu lain. Gunakan praktik aman untuk terumbu dan pemandu/operator lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung kapal, peralatan, pemandu, dan operator',
    },
    tet: {
      summary: 'Área rekifi iha Atauro nia liur ho koral, ikan rekifi, nudibranch, no biota tasi seluk ba snorkeling no mergulhu.',
      transportNote: 'Sa\'e ferry ka barka husi Dili ba Atauro, hafoin arranja snorkeling ka mergulhu lokalmente besik Beloi ka área rekifi seluk. Uza prátika seguru ba rekifi no guia/operadór lokal.',
    },
    pt: {
      summary: 'Áreas de recife em Atauro com corais, peixes de recife, nudibrânquios e outra vida marinha para snorkeling e mergulho.',
      transportNote: 'Apanhe ferry ou barco de Díli para Atauro e organize snorkeling ou mergulho localmente em Beloi ou noutros recifes. Use práticas seguras para os recifes e guias/operadores locais.',
      estimatedCost: 'Médio a alto dependendo de barco, equipamento, guia e operador',
    },
  },
  one_dollar_beach: {
    id: {
      summary: 'Pantai indah di pesisir utara timur Dili, sering dikunjungi sebagai pelarian pantai singkat.',
      transportNote: 'Gunakan transportasi ke arah timur dari Dili menuju Manatuto/Baucau atau atur kendaraan pribadi. Konfirmasi pemberhentian secara lokal karena bus regional mungkin tidak berhenti langsung untuk wisata.',
      estimatedCost: 'Rendah hingga sedang tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Tasi-ibun furak iha kosta norte loro-sa\'e Dili, dala barak vizita hanesan eskapa badak ba tasi.',
      transportNote: 'Uza transporte ba loro-sa\'e husi Dili ba Manatuto/Baucau ka arranja karreta privadu. Konfirma paradu lokalmente tanba bus rejionál karik la para diretamente ba turizmu.',
    },
    pt: {
      summary: 'Praia cénica na costa norte a leste de Díli, frequentemente visitada como escapada costeira curta.',
      transportNote: 'Use transporte para leste de Díli em direção a Manatuto/Baucau ou organize veículo privado. Confirme paragens localmente, pois os autocarros regionais podem não parar diretamente para turismo.',
      estimatedCost: 'Baixo a médio dependendo de transporte partilhado ou privado',
    },
  },
  com_beach: {
    id: {
      summary: 'Desa pantai tenang di pesisir timur jauh, sering menjadi titik pesisir sebelum perjalanan ke Lospalos, Tutuala, atau Jaco.',
      transportNote: 'Berangkat ke timur dari Dili menuju Baucau dan Lospalos, lalu lanjut secara lokal ke Com. Konfirmasi transportasi lanjutan karena jadwal layanan publik bisa informal.',
      estimatedCost: 'Sedang hingga tinggi tergantung bus bersama, transfer lokal, atau kendaraan pribadi',
    },
    tet: {
      summary: 'Aldeia tasi-ibun kalmu iha kosta loro-sa\'e distante, dala barak sai pontu paradu antes viajen ba Lospalos, Tutuala, ka Jaco.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Baucau no Lospalos, hafoin kontinua lokalmente ba Com. Konfirma transporte tuir mai tanba horariu servisu publiku bele informál.',
    },
    pt: {
      summary: 'Aldeia costeira tranquila no extremo leste, muitas vezes usada como paragem antes de Lospalos, Tutuala ou Jaco.',
      transportNote: 'Viaje para leste de Díli em direção a Baucau e Lospalos, depois continue localmente até Com. Confirme transporte seguinte, pois os horários públicos podem ser informais.',
      estimatedCost: 'Médio a alto dependendo de autocarro partilhado, transferência local ou veículo privado',
    },
  },
  bubble_beach: {
    id: {
      summary: 'Pantai dan area diving di barat Dili, dikenal dengan gelembung bawah laut dan pemandangan laut jernih.',
      transportNote: 'Berangkat ke barat dari Dili menuju Liquica dengan kendaraan pribadi atau transportasi arah barat yang dikonfirmasi secara lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Tasi-ibun no área mergulhu iha loro-monu Dili, koñesidu ho bubble babain-tasi no vista tasi klaru.',
      transportNote: 'Bá loro-monu husi Dili ba Liquiça ho karreta privadu ka transporte loro-monu konfirmadu lokalmente.',
    },
    pt: {
      summary: 'Praia e área de mergulho a oeste de Díli, conhecida por bolhas subaquáticas e vistas claras do mar.',
      transportNote: 'Viaje para oeste de Díli em direção a Liquica por veículo privado ou transporte para oeste confirmado localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  ai_pelo_prison: {
    id: {
      summary: 'Reruntuhan penjara kolonial Portugis abad ke-19 dekat Lauhata, di barat Dili dan dekat Laut Savu.',
      transportNote: 'Gunakan transportasi ke arah Liquica atau atur taksi/kendaraan pribadi dari Dili. Konfirmasi titik turun dan transportasi pulang secara lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Ruina prizaun kolonial Portugés seklu-19 besik Lauhata, iha loro-monu Dili no besik Tasi Savu.',
      transportNote: 'Uza transporte ba Liquiça ka arranja taxi/karreta privadu husi Dili. Konfirma pontu sai no transporte fila lokalmente.',
    },
    pt: {
      summary: 'Ruínas de prisão colonial portuguesa do século XIX perto de Lauhata, a oeste de Díli e junto ao Mar de Savu.',
      transportNote: 'Use transporte para Liquica ou organize táxi/veículo privado a partir de Díli. Confirme localmente o ponto de paragem e o regresso.',
      estimatedCost: 'Baixo a médio dependendo de transporte partilhado ou privado',
    },
  },
  tasitolu_wetlands: {
    id: {
      summary: 'Area danau dan lahan basah terlindungi di barat pusat Dili, dikenal dengan burung air dan pemandangan pesisir.',
      transportNote: 'Bisa dicapai dari Dili dengan taksi, kendaraan pribadi, atau koridor microlet sisi barat menuju Tasi Tolu dan Comoro.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Área tasi no rai-fuik protejidu iha loro-monu sentru Dili, koñesidu ho manu-bee no vista kosta.',
      transportNote: 'Bele asesu husi Dili ho taxi, karreta privadu, ka koredór microlet parte loro-monu ba Tasi Tolu no Comoro.',
    },
    pt: {
      summary: 'Área protegida de lago e zona húmida a oeste do centro de Díli, conhecida por aves aquáticas e paisagem costeira.',
      transportNote: 'Acessível a partir de Díli por táxi, veículo privado ou corredores de microlet do lado oeste para Tasi Tolu e Comoro.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  dare_memorial: {
    id: {
      summary: 'Memorial dan kafe di perbukitan atas Dili, terkait sejarah Perang Dunia II dan pemandangan kota.',
      transportNote: 'Naik dari Dili dengan taksi, kendaraan pribadi, atau transportasi regional arah Aileu dengan konfirmasi lokal. Berjalan kaki dari pusat Dili tidak praktis untuk kebanyakan pengunjung.',
      estimatedCost: 'Rendah hingga sedang tergantung taksi atau kendaraan pribadi',
    },
    tet: {
      summary: 'Memorial no kafé iha foho leten Dili, ligadu ho istória Funu Mundial II no vista sidade.',
      transportNote: 'Sa\'e husi Dili ho taxi, karreta privadu, ka transporte rejionál ba Aileu ho konfirmasaun lokal. La\'o ain husi sentru Dili la prátiku ba maioria vizitante.',
    },
    pt: {
      summary: 'Memorial e café nas colinas acima de Díli, ligado à história da Segunda Guerra Mundial e às vistas da cidade.',
      transportNote: 'Suba a partir de Díli por táxi, veículo privado ou transporte regional em direção a Aileu com confirmação local. Caminhar desde o centro de Díli não é prático para a maioria dos visitantes.',
      estimatedCost: 'Baixo a médio dependendo de táxi ou veículo privado',
    },
  },
  maubisse: {
    id: {
      summary: 'Kota dataran tinggi yang dikenal dengan udara sejuk, pemandangan gunung, area kopi, dan pousada bersejarah.',
      transportNote: 'Paling baik dicapai dengan kendaraan pribadi, 4WD, atau transportasi antarkota yang diatur lokal dari Dili. Kondisi jalan dan waktu tempuh perlu diverifikasi.',
      estimatedCost: 'Sedang; bervariasi tergantung jenis kendaraan dan apakah bersama atau pribadi',
    },
    tet: {
      summary: 'Vila foho ne\'ebé koñesidu ho anin friu, vista foho, área kafé, no pousada istóriku.',
      transportNote: 'Asesu diak liu ho karreta privadu, 4WD, ka transporte inter-munisípiu arranjadu lokalmente husi Dili. Kondisaun estrada no tempu viajen presiza verifika.',
    },
    pt: {
      summary: 'Vila de montanha conhecida pelo clima fresco, vistas de montanha, zonas de café e a pousada histórica.',
      transportNote: 'Melhor acesso por veículo privado, 4x4 ou transporte intermunicipal combinado localmente a partir de Díli. Verifique condições da estrada e tempo de viagem.',
      estimatedCost: 'Médio; varia conforme o tipo de veículo e se é partilhado ou privado',
    },
  },
  mount_ramelau: {
    id: {
      summary: 'Gunung tertinggi Timor-Leste, umum didaki dari Hato Builico untuk melihat matahari terbit.',
      transportNote: 'Gunakan 4WD/kendaraan pribadi yang kuat dari Dili ke Hato Builico, lalu hiking dengan pemandu lokal. Konfirmasi kondisi jalan dan cuaca.',
      estimatedCost: 'Tinggi dibanding perjalanan di Dili; tergantung kendaraan, pemandu, dan menginap',
    },
    tet: {
      summary: 'Foho aas liu iha Timor-Leste, komum haleu-monte husi Hato Builico atu haree loro-sa\'e.',
      transportNote: 'Uza 4WD/karreta privadu forte husi Dili ba Hato Builico, hafoin haleu-monte ho guia lokal. Konfirma kondisaun estrada no tempu.',
    },
    pt: {
      summary: 'A montanha mais alta de Timor-Leste, normalmente subida a partir de Hato Builico para ver o nascer do sol.',
      transportNote: 'Use 4x4/veículo privado robusto de Díli para Hato Builico, depois caminhe com guia local. Confirme estrada e tempo.',
      estimatedCost: 'Alto em comparação com viagens em Díli; depende de veículo, guia e pernoita',
    },
  },
  mount_matebian: {
    id: {
      summary: 'Gunung utama di Munisipalitas Baucau, dikenal untuk hiking, ziarah, dan nilai sejarah.',
      transportNote: 'Berangkat dari Dili menuju Baucau, lalu atur transportasi lokal dan pemandu di sekitar Baguia atau Matebian. Konfirmasi kondisi jalan dan cuaca.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan rencana menginap',
    },
    tet: {
      summary: 'Foho importante iha Munisípiu Baucau, koñesidu ba haleu-monte, peregrinasaun, no valor istóriku.',
      transportNote: 'Bá husi Dili ba Baucau, hafoin arranja transporte lokal no guia besik Baguia ka Matebian. Konfirma estrada no tempu.',
    },
    pt: {
      summary: 'Montanha importante no Município de Baucau, conhecida por caminhadas, peregrinação e significado histórico.',
      transportNote: 'Viaje de Díli para Baucau, depois organize transporte local e guia em Baguia ou Matebian. Confirme estrada e tempo.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia e plano de pernoita',
    },
  },
  mundo_perdido: {
    id: {
      summary: 'Area pegunungan berhutan dekat Ossu dan Venilale, terkenal dengan panorama, burung, dan lanskap dataran tinggi sejuk.',
      transportNote: 'Gunakan transportasi regional ke arah timur menuju Baucau atau Viqueque, lalu atur kendaraan lokal dan pemandu di sekitar Venilale atau Ossu.',
      estimatedCost: 'Sedang hingga tinggi tergantung pemandu dan kendaraan',
    },
    tet: {
      summary: 'Área foho ho ai-fuan besik Ossu no Venilale, koñesidu ho panorama, manu-fuik, no klimatu friu iha rai-aas.',
      transportNote: 'Uza transporte rejionál ba loro-sa\'e liu Baucau ka Viqueque, hafoin arranja karreta lokal no guia besik Venilale ka Ossu.',
    },
    pt: {
      summary: 'Área montanhosa florestada perto de Ossu e Venilale, conhecida pela paisagem, aves e clima fresco de altitude.',
      transportNote: 'Use transporte regional para leste em direção a Baucau ou Viqueque, depois organize veículo local e guia em Venilale ou Ossu.',
      estimatedCost: 'Médio a alto dependendo de guia e veículo',
    },
  },
  jaco_island: {
    id: {
      summary: 'Pulau sakral terpencil di seberang Valu Beach, dikenal dengan air jernih, pantai, snorkeling, dan akses Taman Nasional Nino Konis Santana.',
      transportNote: 'Berangkat ke timur dari Dili menuju Tutuala, turun ke Valu Beach dengan 4WD, lalu gunakan kapal nelayan lokal kecil ke Jaco.',
      estimatedCost: 'Sangat bervariasi; konfirmasi biaya kendaraan, akomodasi, dan kapal secara lokal',
    },
    tet: {
      summary: 'Illa sagradu distante iha oin Valu Beach, koñesidu ho bee klaru, tasi-ibun, snorkeling, no asesu Parki Nasionál Nino Konis Santana.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Tutuala, hakat ba Valu Beach ho 4WD, hafoin uza barka peskadór lokal ki\'ik ba Jaco.',
    },
    pt: {
      summary: 'Ilha sagrada remota em frente à Praia de Valu, conhecida por águas claras, praias, snorkeling e acesso ao Parque Nacional Nino Konis Santana.',
      transportNote: 'Viaje para leste de Díli até Tutuala, desça para a Praia de Valu em 4x4 e use pequeno barco local de pesca até Jaco.',
      estimatedCost: 'Muito variável; confirme localmente veículo, alojamento e barco',
    },
  },
  valu_beach: {
    id: {
      summary: 'Pantai terpencil di Tutuala yang menjadi titik akses perahu kecil utama ke Pulau Jaco.',
      transportNote: 'Berangkat dari Dili menuju Lospalos dan Tutuala, lanjut dengan 4WD turun ke Valu Beach, lalu atur akses kapal lokal ke Jaco jika diperlukan.',
      estimatedCost: 'Sangat bervariasi; konfirmasi biaya kendaraan dan kapal secara lokal',
    },
    tet: {
      summary: 'Tasi-ibun distante iha Tutuala ne\'ebé sai pontu asesu barka ki\'ik prinsipál ba Illa Jaco.',
      transportNote: 'Bá husi Dili ba Lospalos no Tutuala, kontinua ho 4WD hakat ba Valu Beach, hafoin arranja asesu barka lokal ba Jaco se presiza.',
    },
    pt: {
      summary: 'Praia remota em Tutuala usada como principal ponto de acesso por pequenos barcos à Ilha de Jaco.',
      transportNote: 'Viaje de Díli para Lospalos e Tutuala, continue em 4x4 até à Praia de Valu e organize barco local para Jaco se necessário.',
      estimatedCost: 'Muito variável; confirme localmente custos de veículo e barco',
    },
  },
  paitchau_range: {
    id: {
      summary: 'Pegunungan di dalam Taman Nasional Nino Konis Santana, dekat Tutuala dan Danau Ira Lalaro.',
      transportNote: 'Gunakan transportasi regional ke arah timur menuju Lospalos, lalu atur 4WD lokal dan pemandu di sekitar Tutuala/Taman Nasional Nino Konis Santana.',
      estimatedCost: 'Sedang hingga tinggi tergantung pemandu dan kendaraan',
    },
    tet: {
      summary: 'Foho iha laran Parki Nasionál Nino Konis Santana, besik Tutuala no Danau Ira Lalaro.',
      transportNote: 'Uza transporte rejionál ba loro-sa\'e ba Lospalos, hafoin arranja 4WD lokal no guia besik Tutuala/Parki Nasionál Nino Konis Santana.',
    },
    pt: {
      summary: 'Cordilheira dentro do Parque Nacional Nino Konis Santana, perto de Tutuala e do Lago Ira Lalaro.',
      transportNote: 'Use transporte regional para leste até Lospalos, depois organize 4x4 local e guia em Tutuala/Parque Nacional Nino Konis Santana.',
      estimatedCost: 'Médio a alto dependendo de guia e veículo',
    },
  },
  lake_ira_lalaro: {
    id: {
      summary: 'Danau musiman besar dan lanskap lahan basah di Lautem, di wilayah Taman Nasional Nino Konis Santana.',
      transportNote: 'Berangkat ke timur menuju Lospalos, lalu gunakan transportasi lokal atau panduan 4WD untuk akses taman nasional dan danau.',
      estimatedCost: 'Sedang hingga tinggi tergantung pemandu lokal dan kendaraan',
    },
    tet: {
      summary: 'Danau sazonál boot no rai-fuik iha Lautem, iha área Parki Nasionál Nino Konis Santana.',
      transportNote: 'Bá loro-sa\'e ba Lospalos, hafoin uza transporte lokal ka guia 4WD ba asesu parki nasionál no danau.',
    },
    pt: {
      summary: 'Grande lago sazonal e paisagem húmida em Lautem, na região do Parque Nacional Nino Konis Santana.',
      transportNote: 'Viaje para leste até Lospalos, depois use transporte local ou orientação em 4x4 para aceder ao parque nacional e ao lago.',
      estimatedCost: 'Médio a alto dependendo de guia local e veículo',
    },
  },
  nino_konis_santana_np: {
    id: {
      summary: 'Taman nasional pertama Timor-Leste, melindungi lanskap timur, habitat pesisir, Jaco, Danau Ira Lalaro, Paitchau, dan area laut.',
      transportNote: 'Berangkat ke timur dari Dili menuju Lospalos, Tutuala, Valu, atau Com, lalu atur akses 4WD/pemandu lokal sesuai area taman yang dituju.',
      estimatedCost: 'Sedang hingga tinggi tergantung jarak, 4WD, pemandu, kapal, dan rencana menginap',
    },
    tet: {
      summary: 'Parki nasionál primeiru Timor-Leste, proteje rai-fuik loro-sa\'e, habitat kosta, Jaco, Danau Ira Lalaro, Paitchau, no área tasi.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Lospalos, Tutuala, Valu, ka Com, hafoin arranja asesu 4WD/guia lokal tuir área parki hakarak.',
    },
    pt: {
      summary: 'Primeiro parque nacional de Timor-Leste, protegendo paisagens orientais, habitats costeiros, Jaco, Lago Ira Lalaro, Paitchau e áreas marinhas.',
      transportNote: 'Viaje para leste de Díli até Lospalos, Tutuala, Valu ou Com, depois organize 4x4/guia local conforme a área exata do parque.',
      estimatedCost: 'Médio a alto dependendo de distância, 4x4, guia, barco e pernoita',
    },
  },
  lore_forest_coast: {
    id: {
      summary: 'Area hutan dan pesisir terpencil di Lautem yang terkait habitat Important Bird Area dan vegetasi pesisir.',
      transportNote: 'Berangkat ke timur menuju Lospalos/Lautem, lalu atur transportasi lokal dan pemandu ke Lore. Jalan dan akses harus dikonfirmasi secara lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan lokal dan pemandu',
    },
    tet: {
      summary: 'Área ai-fuan no kosta distante iha Lautem ne\'ebé ligadu ho habitat Important Bird Area no vejetasaun kosta.',
      transportNote: 'Bá loro-sa\'e ba Lospalos/Lautem, hafoin arranja transporte lokal no guia ba Lore. Estrada no asesu tenke konfirma lokalmente.',
    },
    pt: {
      summary: 'Área remota de floresta e costa em Lautem associada a habitat de Important Bird Area e vegetação costeira.',
      transportNote: 'Viaje para leste até Lospalos/Lautem, depois organize transporte local e guia para Lore. Estradas e acesso devem ser confirmados localmente.',
      estimatedCost: 'Médio a alto dependendo de veículo local e guia',
    },
  },
  baucau_old_town: {
    id: {
      summary: 'Kota kedua Timor-Leste, dikenal dengan bangunan kolonial, suasana kota lama, kolam alami, dan pesisir dekatnya.',
      transportNote: 'Bus/minibus publik umum berangkat dari Terminal Becora menuju Baucau dan distrik timur. Konfirmasi tarif dan waktu berangkat secara lokal.',
      estimatedCost: 'Tarif bus publik ke Baucau sering dilaporkan sekitar 5 USD, tetapi verifikasi di terminal',
    },
    tet: {
      summary: 'Sidade daruak Timor-Leste, koñesidu ho edifísiu kolonial, atmosfera sidade tuan, pisina naturál, no kosta besik.',
      transportNote: 'Bus/minibus publiku komum sai husi Terminal Becora ba Baucau no distritu loro-sa\'e. Konfirma tarifa no oras sai lokalmente.',
    },
    pt: {
      summary: 'Segunda cidade de Timor-Leste, conhecida por edifícios coloniais, atmosfera da cidade antiga, piscina natural e costa próxima.',
      transportNote: 'Autocarros/minibus públicos costumam partir do Terminal Becora para Baucau e distritos orientais. Confirme tarifa e hora de partida localmente.',
      estimatedCost: 'A tarifa de autocarro público para Baucau é frequentemente reportada em cerca de 5 USD, mas confirme no terminal',
    },
  },
  betano_coast: {
    id: {
      summary: 'Permukiman pesisir selatan di Manufahi dengan pantai pasir hitam dan sejarah Perang Dunia II di sekitar Teluk Betano.',
      transportNote: 'Gunakan transportasi arah selatan menuju Same/Betano atau atur kendaraan pribadi. Konfirmasi kondisi jalan dan opsi transfer lokal sebelum berangkat.',
      estimatedCost: 'Sedang hingga tinggi tergantung transportasi dan apakah digabung dengan Same atau perjalanan pesisir selatan',
    },
    tet: {
      summary: 'Povoasaun kosta sul iha Manufahi ho tasi-ibun rae metan no istória Funu Mundial II besik Baía Betano.',
      transportNote: 'Uza transporte ba sul ba Same/Betano ka arranja karreta privadu. Konfirma kondisaun estrada no opsaun transfer lokal antes de sai.',
    },
    pt: {
      summary: 'Povoação da costa sul em Manufahi com litoral de areia preta e história da Segunda Guerra Mundial na Baía de Betano.',
      transportNote: 'Use transporte para sul em direção a Same/Betano ou organize veículo privado. Confirme estrada e opções locais antes de partir.',
      estimatedCost: 'Médio a alto dependendo do transporte e se combinado com Same ou costa sul',
    },
  },
  pante_macassar: {
    id: {
      summary: 'Ibu kota pesisir eksklave Oecusse, dikenal dengan lokasi terpencil, pantai depan kota, dan geografi sejarah yang khas.',
      transportNote: 'Perlu perencanaan khusus dari daratan utama Timor-Leste: penerbangan, transportasi laut, atau perjalanan darat via Indonesia tergantung ketersediaan dan aturan perbatasan terbaru.',
      estimatedCost: 'Sedang hingga tinggi; konfirmasi transportasi, dokumen, dan jadwal terbaru sebelum bepergian',
    },
    tet: {
      summary: 'Kapitál kosta enklave Oekusi, koñesidu ho lokalizasaun distante, tasi-ibun sidade, no jeografia istóriku distintu.',
      transportNote: 'Presiza planeamentu espesiál husi rai-tomak Timor-Leste: voo, transporte tasi, ka viajen rai liu Indonézia tuir disponibilidade no regra fronteira foun.',
    },
    pt: {
      summary: 'Capital costeira do enclave de Oecusse, conhecida pela localização remota, frente de praia e geografia histórica distinta.',
      transportNote: 'Requer planeamento especial a partir do território principal: voo, transporte marítimo ou viagem terrestre via Indonésia conforme disponibilidade e requisitos de fronteira.',
      estimatedCost: 'Médio a alto; confirme transporte, documentos e horário atuais antes de viajar',
    },
  },
  balibo_fort: {
    id: {
      summary: 'Benteng kota bukit bersejarah dekat perbatasan barat dengan pemandangan pedesaan luas dan Balibo House di dekatnya.',
      transportNote: 'Paling baik dicapai dengan kendaraan pribadi atau tur teratur dari Dili. Transportasi publik ke barat mungkin membutuhkan transfer lokal dan waktu fleksibel.',
      estimatedCost: 'Sedang hingga tinggi; tergantung kendaraan pribadi atau transportasi bersama',
    },
    tet: {
      summary: 'Forte istóriku iha vila-foho besik fronteira loro-monu ho vista rurál luan no Balibo House besik.',
      transportNote: 'Asesu diak liu ho karreta privadu ka tour arranjadu husi Dili. Transporte publiku ba loro-monu bele presiza transferénsia lokal no oras flexível.',
    },
    pt: {
      summary: 'Forte histórico numa vila de colina perto da fronteira oeste, com amplas vistas rurais e a Balibo House próxima.',
      transportNote: 'Melhor acesso por veículo privado ou tour organizado a partir de Díli. Transporte público para oeste pode exigir transferências locais e horários flexíveis.',
      estimatedCost: 'Médio a alto; depende de veículo privado ou transporte partilhado',
    },
  },
  maubara_fort: {
    id: {
      summary: 'Benteng kolonial Belanda di pesisir Maubara, barat Dili, dengan tembok bersejarah dan meriam.',
      transportNote: 'Bisa dicapai lewat jalan barat dari Dili. Gunakan kendaraan pribadi, taksi/sewaan, atau transportasi bersama yang dikonfirmasi lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Forte kolonial Olandés iha kosta Maubara, loro-monu Dili, ho didin istóriku no kanaun.',
      transportNote: 'Bele asesu husi estrada loro-monu husi Dili. Uza karreta privadu, taxi/aluga, ka transporte hamutuk konfirmadu lokalmente.',
    },
    pt: {
      summary: 'Forte colonial holandês na costa de Maubara, a oeste de Díli, com muralhas históricas e canhões.',
      transportNote: 'Acessível pela estrada oeste a partir de Díli. Use veículo privado, táxi/aluguer ou transporte partilhado confirmado localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  marobo_hot_springs: {
    id: {
      summary: 'Pemandian air panas bersejarah di Bobonaro dengan struktur pemandian era Portugis dan lingkungan pegunungan.',
      transportNote: 'Berangkat ke barat dari Dili menuju Maliana/Bobonaro, lalu atur transportasi lokal ke Marobo. Konfirmasi kondisi jalan dan akses secara lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Fatin bee-manas istóriku iha Bobonaro ho estrutura banhu era Portugés no ambiente foho.',
      transportNote: 'Bá loro-monu husi Dili ba Maliana/Bobonaro, hafoin arranja transporte lokal ba Marobo. Konfirma kondisaun estrada no asesu lokalmente.',
    },
    pt: {
      summary: 'Termas históricas em Bobonaro com antigas estruturas balneares da era portuguesa e montanhas em redor.',
      transportNote: 'Viaje para oeste de Díli em direção a Maliana/Bobonaro, depois organize transporte local para Marobo. Confirme estrada e acesso localmente.',
      estimatedCost: 'Médio a alto dependendo de transporte partilhado ou privado',
    },
  },
  seloi_kraik_lagoon: {
    id: {
      summary: 'Laguna air tawar kecil dekat Seloi, cocok sebagai tempat singgah tenang di tengah lanskap dataran tinggi Aileu.',
      transportNote: 'Kunjungi sebagai pemberhentian di jalan Dili-Aileu-Gleno dengan kendaraan pribadi atau transportasi lokal yang diatur.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Lagoa bee-mos ki\'ik besik Seloi, diak hanesan fatin para kalmu iha rai-fuik rai-aas Aileu.',
      transportNote: 'Vizita hanesan paradu iha estrada Dili-Aileu-Gleno ho karreta privadu ka transporte lokal arranjadu.',
    },
    pt: {
      summary: 'Pequena lagoa de água doce perto de Seloi, boa para uma pausa tranquila na paisagem de altitude de Aileu.',
      transportNote: 'Visite como paragem na estrada Díli-Aileu-Gleno por veículo privado ou transporte local combinado.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  nicolau_lobato_aissirimou: {
    id: {
      summary: 'Memorial di Aissirimou yang menandai sejarah insurjensi bersenjata 15 Agustus 1975.',
      transportNote: 'Kunjungi dengan kendaraan pribadi atau transportasi lokal di koridor Dili-Aileu; konfirmasi akses tepatnya secara lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Memorial iha Aissirimou ne\'ebé marka istória insurjénsia armadu 15 Agostu 1975.',
      transportNote: 'Vizita ho karreta privadu ka transporte lokal iha korredór Dili-Aileu; konfirma asesu tuir loloos lokalmente.',
    },
    pt: {
      summary: 'Memorial em Aissirimou que marca a história da insurreição armada de 15 de agosto de 1975.',
      transportNote: 'Visite por veículo privado ou transporte local no corredor Díli-Aileu; confirme o acesso exato localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  ermera_coffee_country: {
    id: {
      summary: 'Area penghasil kopi di dataran tinggi yang terjal, dengan lereng berhutan, rute road touring, mountain biking, dan kota pasar.',
      transportNote: 'Berangkat dari Dili menuju Gleno dan Ermera dengan transportasi regional, kendaraan pribadi, atau tur. Kondisi jalan dan waktu pulang perlu dicek lokal.',
      estimatedCost: 'Sedang tergantung transportasi dan apakah kunjungan kebun kopi diatur',
    },
    tet: {
      summary: 'Área produtór kafé iha rai-aas ne\'ebé lakan, ho eskarpa ho ai-fuan, rutu road touring, mountain biking, no vila-merkadu.',
      transportNote: 'Bá husi Dili ba Gleno no Ermera ho transporte rejionál, karreta privadu, ka tour. Kondisaun estrada no oras fila presiza verifika lokalmente.',
    },
    pt: {
      summary: 'Área montanhosa produtora de café, com encostas florestadas, passeios de estrada, BTT e vilas-mercado.',
      transportNote: 'Viaje de Díli para Gleno e Ermera por transporte regional, veículo privado ou tour. Verifique estrada e horário de regresso localmente.',
      estimatedCost: 'Médio dependendo do transporte e de visitas a plantações',
    },
  },
  letefoho_village: {
    id: {
      summary: 'Desa dataran tinggi di sisi barat Mt Ramelau, dengan lanskap kopi dan rumah tradisional Timor.',
      transportNote: 'Gunakan kendaraan pribadi atau transportasi lokal dari Dili/Gleno/Ermera. Konfirmasi kondisi jalan dan opsi pemandu sebelum berangkat.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan menginap',
    },
    tet: {
      summary: 'Suku rai-aas iha sorin loro-monu Mt Ramelau, ho paisajen kafé no uma tradisionál Timor.',
      transportNote: 'Uza karreta privadu ka transporte lokal husi Dili/Gleno/Ermera. Konfirma kondisaun estrada no opsaun guia antes de sai.',
    },
    pt: {
      summary: 'Aldeia de altitude no flanco oeste do Mt Ramelau, com paisagens de café e casas tradicionais timorenses.',
      transportNote: 'Use veículo privado ou transporte local a partir de Díli/Gleno/Ermera. Confirme estrada e opções de guia antes de viajar.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia e pernoita',
    },
  },
  suai_cathedral_covalima_coast: {
    id: {
      summary: 'Pusat regional barat daya dengan katedral besar, dataran pesisir, rawa asin, dan pantai pasir hitam menghadap Laut Timor.',
      transportNote: 'Berangkat dari Dili menuju Same/Betano/Suai atau gunakan transportasi barat daya yang dikonfirmasi lokal. Perjalanan panjang dan kondisi jalan perlu diverifikasi.',
      estimatedCost: 'Sedang hingga tinggi tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Sentru rejionál sudueste ho katedrál boot, rai-tasi, tasi-masin, no tasi-ibun rae metan hare ba Tasi Timor.',
      transportNote: 'Bá husi Dili ba Same/Betano/Suai ka uza transporte sudueste konfirmadu lokalmente. Konta ho viajen naruk no konfirma estrada.',
    },
    pt: {
      summary: 'Centro regional do sudoeste com grande catedral, planícies costeiras, sapais e praias de areia preta viradas para o Mar de Timor.',
      transportNote: 'Viaje de Díli para Same/Betano/Suai ou use transporte sudoeste confirmado localmente. Conte com viagem longa e confirme estradas.',
      estimatedCost: 'Médio a alto dependendo de transporte partilhado ou privado',
    },
  },
  same_kablaki: {
    id: {
      summary: 'Kota lembah sungai yang rimbun, menjadi basis hiking Mt Kablaki, berenang di sungai, bangunan era Portugis, dan perjalanan ke pesisir selatan.',
      transportNote: 'Berangkat ke selatan dari Dili via Aituto menuju Same dengan transportasi regional atau kendaraan pribadi. Konfirmasi kondisi jalan, pemandu, dan transportasi pulang.',
      estimatedCost: 'Sedang hingga tinggi tergantung transportasi dan pemandu',
    },
    tet: {
      summary: 'Vila iha vale-mota ho ai-fuan matak, base ba haleu-monte Mt Kablaki, naik iha mota, edifísiu era Portugés, no viajen ba kosta sul.',
      transportNote: 'Bá sul husi Dili liu Aituto ba Same ho transporte rejionál ka karreta privadu. Konfirma estrada, guia, no transporte fila.',
    },
    pt: {
      summary: 'Vila num vale fluvial verde, base para caminhadas ao Mt Kablaki, natação no rio, edifícios portugueses e viagens à costa sul.',
      transportNote: 'Viaje para sul de Díli via Aituto até Same por transporte regional ou veículo privado. Confirme estradas, guias e regresso.',
      estimatedCost: 'Médio a alto dependendo de transporte e guia',
    },
  },
  piscina_de_baucau: {
    id: {
      summary: 'Kolam renang publik besar bersumber mata air di Baucau, berada di taman dan dekat area wisata kota lama.',
      transportNote: 'Capai Baucau dari Dili dengan bus/minibus arah timur atau kendaraan pribadi, lalu gunakan transportasi lokal di dalam kota.',
      estimatedCost: 'Rendah hingga sedang; verifikasi biaya masuk dan transportasi lokal',
    },
    tet: {
      summary: 'Pisina publiku boot ho bee-matan iha Baucau, iha jardín no besik área turístiku sidade tuan.',
      transportNote: 'To\'o Baucau husi Dili ho bus/minibus loro-sa\'e ka karreta privadu, hafoin uza transporte lokal iha sidade.',
    },
    pt: {
      summary: 'Grande piscina pública alimentada por nascente em Baucau, situada em jardins e ligada à zona antiga da cidade.',
      transportNote: 'Chegue a Baucau desde Díli por autocarro/minibus para leste ou veículo privado, depois use transporte local na cidade.',
      estimatedCost: 'Baixo a médio; confirme entrada e transporte local',
    },
  },
  venilale: {
    id: {
      summary: 'Retiro pegunungan era Portugis di selatan Baucau dengan arsitektur kolonial, pemandangan Mt Matebian, mata air panas, dan terowongan WWII dekatnya.',
      transportNote: 'Pergi via Baucau, lalu lanjut ke selatan dengan transportasi lokal, motor, atau kendaraan pribadi. Konfirmasi kondisi jalan dan pemandu lokal.',
      estimatedCost: 'Sedang tergantung transfer dan pemandu',
    },
    tet: {
      summary: 'Fatin deskansu foho era Portugés iha sul Baucau ho arkitetura kolonial, vista Mt Matebian, bee-manas, no túnel WWII besik.',
      transportNote: 'Bá liu Baucau, hafoin kontinua ba sul ho transporte lokal, motór, ka karreta privadu. Konfirma kondisaun estrada no guia lokal.',
    },
    pt: {
      summary: 'Retiro de montanha da era portuguesa a sul de Baucau, com arquitetura colonial, vistas para Mt Matebian, termas e túneis da WWII próximos.',
      transportNote: 'Viaje via Baucau e continue para sul por transporte local, mota ou veículo privado. Confirme estrada e guia local.',
      estimatedCost: 'Médio dependendo de transferência e guia',
    },
  },
  loi_hunu: {
    id: {
      summary: 'Area pedesaan rimbun untuk berenang di Sungai Loi Hunu, hiking berpemandu, gua, sejarah resistensi, dan akses Mundo Perdido.',
      transportNote: 'Berangkat ke timur dari Dili via Baucau/Venilale menuju Viqueque atau Loi Hunu, lalu atur transportasi dan pemandu lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan menginap',
    },
    tet: {
      summary: 'Área rurál matak ba naik iha Mota Loi Hunu, haleu-monte ho guia, gruta, istória rezisténsia, no asesu Mundo Perdido.',
      transportNote: 'Bá loro-sa\'e husi Dili liu Baucau/Venilale ba Viqueque ka Loi Hunu, hafoin arranja transporte no guia lokal.',
    },
    pt: {
      summary: 'Campo verdejante para nadar no Rio Loi Hunu, caminhadas guiadas, grutas, história da resistência e acesso ao Mundo Perdido.',
      transportNote: 'Viaje para leste de Díli via Baucau/Venilale até Viqueque ou Loi Hunu, depois organize transporte e guia local.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia e pernoita',
    },
  },
  laleia_church: {
    id: {
      summary: 'Gereja menara kembar berwarna pastel di Laleia, disebut sebagai salah satu gereja indah di Timor-Leste.',
      transportNote: 'Kunjungi sebagai pemberhentian di jalan pesisir Dili-Manatuto-Baucau dengan transportasi arah timur atau kendaraan pribadi.',
      estimatedCost: 'Rendah hingga sedang tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Igreja ho dua turre kór pastel iha Laleia, dehan hanesan ida husi igreja furak iha Timor-Leste.',
      transportNote: 'Vizita hanesan paradu iha estrada kosta Dili-Manatuto-Baucau ho transporte ba loro-sa\'e ka karreta privadu.',
    },
    pt: {
      summary: 'Igreja pastel de duas torres em Laleia, apontada como uma das belas igrejas de Timor-Leste.',
      transportNote: 'Visite como paragem na estrada costeira Díli-Manatuto-Baucau por transporte para leste ou veículo privado.',
      estimatedCost: 'Baixo a médio dependendo de transporte partilhado ou privado',
    },
  },
  manatuto_sunday_market: {
    id: {
      summary: 'Kota regional di tepi Sungai Laclo, dikenal dengan pasar Minggu dan tembikar terakota dari tungku lokal.',
      transportNote: 'Gunakan transportasi arah timur dari Dili menuju Manatuto/Baucau atau kendaraan pribadi. Konfirmasi transportasi pulang secara lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Vila rejionál iha ibun Mota Laclo, koñesidu ho merkadu Domingu no serámika terracota husi forno lokal.',
      transportNote: 'Uza transporte ba loro-sa\'e husi Dili ba Manatuto/Baucau ka karreta privadu. Konfirma transporte fila lokalmente.',
    },
    pt: {
      summary: 'Vila regional junto ao Rio Laclo, conhecida pelo mercado de domingo e cerâmica de terracota feita em fornos locais.',
      transportNote: 'Use transporte para leste de Díli em direção a Manatuto/Baucau ou veículo privado. Confirme o regresso localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  lifau_memorial_park: {
    id: {
      summary: 'Taman memorial pesisir dekat Pante Macassar yang menandai tempat kedatangan pertama Portugis pada 1515.',
      transportNote: 'Rencanakan akses ke Oecusse secara terpisah melalui penerbangan, transportasi laut, atau rute darat via Indonesia sesuai ketersediaan dan syarat perbatasan terbaru.',
      estimatedCost: 'Sedang hingga tinggi; konfirmasi transportasi, dokumen, dan biaya transfer lokal',
    },
    tet: {
      summary: 'Parki memorial kosta besik Pante Macassar ne\'ebé marka fatin xegada primeiru Portugés iha 1515.',
      transportNote: 'Planeia asesu Oekusi separadamente liu voo, transporte tasi, ka rutu rai liu Indonézia tuir disponibilidade no regra fronteira foun.',
    },
    pt: {
      summary: 'Parque memorial costeiro perto de Pante Macassar que marca o local onde os portugueses chegaram pela primeira vez em 1515.',
      transportNote: 'Planeie o acesso a Oecusse por voo, transporte marítimo ou rota terrestre via Indonésia conforme disponibilidade e requisitos de fronteira.',
      estimatedCost: 'Médio a alto; confirme transporte, documentos e transfer local',
    },
  },
  mahata_beach: {
    id: {
      summary: 'Pantai di timur Pante Macassar dengan area terumbu untuk snorkeling/diving dan peluang melihat migrasi paus.',
      transportNote: 'Berbasis di Pante Macassar, lalu atur transportasi lokal ke timur menuju Mahata. Konfirmasi kondisi laut dan panduan lokal sebelum snorkeling atau diving.',
      estimatedCost: 'Sedang hingga tinggi tergantung akses Oecusse dan transportasi lokal',
    },
    tet: {
      summary: 'Tasi-ibun iha loro-sa\'e Pante Macassar ho área rekifi ba snorkeling/mergulhu no oportunidade haree migrasaun baleia.',
      transportNote: 'Uza Pante Macassar hanesan base, hafoin arranja transporte lokal ba loro-sa\'e ba Mahata. Konfirma kondisaun tasi no orientasaun lokal antes snorkeling ka mergulhu.',
    },
    pt: {
      summary: 'Praia a leste de Pante Macassar com recifes para snorkeling/mergulho e oportunidades de observar a migração de baleias.',
      transportNote: 'Use Pante Macassar como base e organize transporte local para leste até Mahata. Confirme o mar e orientação local antes de snorkeling ou mergulho.',
      estimatedCost: 'Médio a alto dependendo do acesso a Oecusse e transporte local',
    },
  },
  ili_kere_kere: {
    id: {
      summary: 'Tebing kapur dan situs gambar gua dekat Tutuala, dikenal dengan lukisan prasejarah dan pemandangan lanskap timur Lautem.',
      transportNote: 'Berangkat ke timur dari Dili menuju Lospalos dan Tutuala, lalu atur 4WD lokal dan pemandu untuk akses Ili Kere-Kere dan situs gua sekitar.',
      estimatedCost: 'Sedang hingga tinggi tergantung 4WD, pemandu, dan menginap',
    },
    tet: {
      summary: 'Eskarpa kapur no situ arte rupestre besik Tutuala, koñesidu ho pintura pré-istóriku no vista rai-fuik loro-sa\'e Lautem.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Lospalos no Tutuala, hafoin arranja 4WD lokal no guia ba asesu Ili Kere-Kere no gruta besik.',
    },
    pt: {
      summary: 'Escarpa calcária e sítio de arte rupestre perto de Tutuala, conhecido por pinturas pré-históricas e vistas da paisagem oriental de Lautem.',
      transportNote: 'Viaje para leste de Díli até Lospalos e Tutuala, depois organize 4x4 local e guia para Ili Kere-Kere e grutas próximas.',
      estimatedCost: 'Médio a alto dependendo de 4x4, guia e pernoita',
    },
  },
  tutuala_caves: {
    id: {
      summary: 'Gua kapur dan tebing tinggi dekat Tutuala dengan peninggalan arkeologi, gambar gua, pemandangan hutan, dan akses Jaco/Valu.',
      transportNote: 'Berangkat ke timur dari Dili menuju Lospalos/Tutuala, lalu atur 4WD lokal dan pemandu untuk akses gua, Valu, dan Jaco.',
      estimatedCost: 'Sedang hingga tinggi tergantung 4WD, pemandu, dan menginap',
    },
    tet: {
      summary: 'Gruta kapur no eskarpa aas besik Tutuala ho artefatu arkeolójiku, pintura gruta, vista ai-fuan, no asesu Jaco/Valu.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Lospalos/Tutuala, hafoin arranja 4WD lokal no guia ba asesu gruta, Valu, no Jaco.',
    },
    pt: {
      summary: 'Grutas calcárias e escarpa alta perto de Tutuala com tesouros arqueológicos, desenhos rupestres, vistas de floresta e acesso a Jaco/Valu.',
      transportNote: 'Viaje para leste de Díli até Lospalos/Tutuala, depois organize 4x4 local e guia para grutas, Valu e Jaco.',
      estimatedCost: 'Médio a alto dependendo de 4x4, guia e pernoita',
    },
  },
  motael_church_waterfront: {
    id: {
      summary: 'Gereja bersejarah dan area waterfront dekat pelabuhan pusat Dili, taman, bangunan pemerintah, dan promenade pesisir.',
      transportNote: 'Bisa diakses di pusat Dili dengan berjalan kaki, taksi, microlet, atau kendaraan pribadi.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Igreja istóriku no área beira-tasi besik portu sentru Dili, jardín, edifísiu governu, no promenade kosta.',
      transportNote: 'Bele asesu iha sentru Dili ho la\'o ain, taxi, microlet, ka karreta privadu.',
    },
    pt: {
      summary: 'Igreja histórica e zona ribeirinha perto do porto central de Díli, jardins, edifícios governamentais e passeio costeiro.',
      transportNote: 'Acessível no centro de Díli a pé, de táxi, microlet ou veículo privado.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  dili_harbor_lighthouse: {
    id: {
      summary: 'Mercusuar di sisi pelabuhan Dili, cocok untuk jalan pesisir dan menikmati suasana matahari terbenam.',
      transportNote: 'Bisa dicapai dengan berjalan kaki dari area waterfront pusat atau dengan taksi/kendaraan pribadi di dalam Dili.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Farol iha sorin portu Dili, diak ba la\'o kosta no atmosfera loro-monu tun.',
      transportNote: 'Bele asesu ho la\'o ain husi área beira-tasi sentru ka ho taxi/karreta privadu iha Dili laran.',
    },
    pt: {
      summary: 'Farol junto ao porto de Díli, bom para caminhadas costeiras e ambiente de pôr do sol.',
      transportNote: 'Acessível a pé a partir da zona ribeirinha central ou por táxi/veículo privado dentro de Díli.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  back_beach_dili: {
    id: {
      summary: 'Pantai di belakang tanjung Cristo Rei dengan pemandangan pesisir dan suasana laut yang lebih tenang dekat Cape Fatucama.',
      transportNote: 'Berangkat dari pusat Dili menuju Areia Branca/Cristo Rei dengan taksi, kendaraan pribadi, atau transportasi lokal, lalu lanjut berjalan kaki sesuai akses.',
      estimatedCost: 'Rendah di dalam Dili',
    },
    tet: {
      summary: 'Tasi-ibun iha kotuk promontóriu Cristo Rei ho vista kosta no ambiente tasi kalmu liu besik Cabo Fatucama.',
      transportNote: 'Bá husi sentru Dili ba Areia Branca/Cristo Rei ho taxi, karreta privadu, ka transporte lokal, hafoin kontinua la\'o ain tuir asesu.',
    },
    pt: {
      summary: 'Praia atrás do promontório de Cristo Rei, com vistas costeiras e ambiente marítimo mais tranquilo perto do Cabo Fatucama.',
      transportNote: 'Viaje do centro de Díli para Areia Branca/Cristo Rei por táxi, veículo privado ou transporte local, depois continue a pé conforme o acesso.',
      estimatedCost: 'Baixo dentro de Díli',
    },
  },
  beloi_harbour_market: {
    id: {
      summary: 'Titik masuk utama pengunjung di Atauro dengan aktivitas pelabuhan, akses pasar lokal, tempat makan, dan transportasi lanjutan pulau.',
      transportNote: 'Berangkat dari Pelabuhan Dili ke Atauro dengan feri atau kapal, lalu gunakan transportasi lokal atau berjalan kaki di sekitar Beloi.',
      estimatedCost: 'Biaya feri publik dan biaya lokal pulau bervariasi; konfirmasi jadwal dan tarif sebelum berangkat',
    },
    tet: {
      summary: 'Pontu tama prinsipál vizitante iha Atauro ho atividade portu, asesu merkadu lokal, fatin hahan, no transporte illa tuir mai.',
      transportNote: 'Bá husi Portu Dili ba Atauro ho ferry ka barka, hafoin uza transporte lokal ka la\'o ain besik Beloi.',
    },
    pt: {
      summary: 'Principal ponto de entrada de visitantes em Atauro, com atividade portuária, mercado local, restaurantes e transporte insular.',
      transportNote: 'Viaje do Porto de Díli para Atauro por ferry ou barco, depois use transporte local ou caminhe em Beloi.',
      estimatedCost: 'Ferry público e custos locais variam; confirme horários e tarifas antes de viajar',
    },
  },
  hato_builico: {
    id: {
      summary: 'Desa pegunungan tinggi yang menjadi basis utama hiking berpemandu saat matahari terbit ke Mt Ramelau / Tatamailau.',
      transportNote: 'Gunakan 4WD yang baik atau akses motor dari Dili/Maubisse/Ainaro dan atur pemandu lokal sebelum hiking.',
      estimatedCost: 'Sedang hingga tinggi tergantung 4WD, pemandu, dan menginap',
    },
    tet: {
      summary: 'Suku foho aas ne\'ebé sai base prinsipál ba haleu-monte ho guia iha loro-sa\'e ba Mt Ramelau / Tatamailau.',
      transportNote: 'Uza 4WD di\'ak ka motór husi Dili/Maubisse/Ainaro no arranja guia lokal antes haleu-monte.',
    },
    pt: {
      summary: 'Aldeia de alta montanha usada como base principal para caminhadas guiadas ao nascer do sol até Mt Ramelau / Tatamailau.',
      transportNote: 'Use bom 4x4 ou mota a partir de Díli/Maubisse/Ainaro e organize guia local antes da caminhada.',
      estimatedCost: 'Médio a alto dependendo de 4x4, guia e pernoita',
    },
  },
  pousada_de_baucau: {
    id: {
      summary: 'Pousada merah muda era Portugis yang menghadap kota lama Baucau dan area kolam mata air.',
      transportNote: 'Capai Baucau dari Dili dengan bus/minibus arah timur atau kendaraan pribadi, lalu gunakan transportasi lokal di kota lama.',
      estimatedCost: 'Rendah hingga sedang untuk transportasi; biaya makan/menginap bervariasi',
    },
    tet: {
      summary: 'Pousada kór-rosa era Portugés ne\'ebé hare ba sidade tuan Baucau no área pisina bee-matan.',
      transportNote: 'To\'o Baucau husi Dili ho bus/minibus loro-sa\'e ka karreta privadu, hafoin uza transporte lokal iha sidade tuan.',
    },
    pt: {
      summary: 'Pousada rosa da era portuguesa com vista para a cidade antiga de Baucau e a zona da piscina de nascente.',
      transportNote: 'Chegue a Baucau desde Díli por autocarro/minibus para leste ou veículo privado, depois use transporte local na cidade antiga.',
      estimatedCost: 'Baixo a médio para transporte; refeições/alojamento variam',
    },
  },
  osolata_coast: {
    id: {
      summary: 'Area pesisir di bawah Baucau dengan teluk pasir putih, garis pantai berbatu, dan suasana desa nelayan.',
      transportNote: 'Pergi ke Baucau dulu, lalu atur transportasi lokal menuruni jalan berkelok menuju Osolata dan area pesisir sekitar.',
      estimatedCost: 'Sedang tergantung transfer lokal atau kendaraan pribadi',
    },
    tet: {
      summary: 'Área kosta iha kraik Baucau ho baía kabuk kuru, tasi-ibun fatuk, no ambiente aldeia peskadór.',
      transportNote: 'Bá Baucau uluk, hafoin arranja transporte lokal desse estrada kurva ba Osolata no área kosta besik.',
    },
    pt: {
      summary: 'Zona costeira abaixo de Baucau com enseadas de areia branca, costa rochosa e ambiente de aldeia piscatória.',
      transportNote: 'Viaje primeiro para Baucau, depois organize transporte local pela estrada sinuosa até Osolata e áreas costeiras próximas.',
      estimatedCost: 'Médio dependendo de transferência local ou veículo privado',
    },
  },
  liquica_coastal_road: {
    id: {
      summary: 'Jalan pesisir berbatu di barat Maubara dengan pemandangan laut ke Alor dan peluang melihat paus/lumba-lumba saat musim migrasi.',
      transportNote: 'Gunakan transportasi jalan arah barat dari Dili melalui Liquica/Maubara atau atur kendaraan pribadi agar bisa berhenti fleksibel.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Estrada kosta fatuk iha loro-monu Maubara ho vista tasi ba Alor no oportunidade haree baleia/ikan-suli iha tempu migrasaun.',
      transportNote: 'Uza transporte estrada ba loro-monu husi Dili liu Liquiça/Maubara ka arranja karreta privadu atu bele para flexível.',
    },
    pt: {
      summary: 'Estrada costeira rochosa a oeste de Maubara com vistas para Alor e potencial de observação de baleias/golfinhos na migração.',
      transportNote: 'Use transporte rodoviário para oeste desde Díli por Liquica/Maubara ou organize veículo privado para paragens flexíveis.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  viqueque_town_hot_spring: {
    id: {
      summary: 'Kota regional pesisir selatan dengan sekolah dan gereja era Portugis, mata air panas dekat kota, pertanian, dan tradisi tenun tais.',
      transportNote: 'Berangkat ke timur/selatan dari Dili via Baucau atau transportasi regional menuju Viqueque. Konfirmasi kondisi jalan dan penginapan sebelum berangkat.',
      estimatedCost: 'Sedang hingga tinggi tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Vila rejionál kosta sul ho eskola no igreja era Portugés, bee-manas besik sidade, agrikultura, no tradisaun tais.',
      transportNote: 'Bá loro-sa\'e/sul husi Dili liu Baucau ka transporte rejionál ba Viqueque. Konfirma estrada no fatin hela antes de sai.',
    },
    pt: {
      summary: 'Vila regional da costa sul com escolas e igrejas da era portuguesa, nascente termal próxima, agricultura e tradição de tais.',
      transportNote: 'Viaje para leste/sul de Díli via Baucau ou transporte regional para Viqueque. Confirme estradas e alojamento antes de partir.',
      estimatedCost: 'Médio a alto dependendo de transporte partilhado ou privado',
    },
  },
  fatusuba_garrison: {
    id: {
      summary: 'Bangunan garnisun tua di bukit belakang Pante Macassar, dikenal sebagai situs kolonial dan titik pemandangan.',
      transportNote: 'Berbasis di Pante Macassar dan atur transportasi lokal atau pemandu ke lokasi bukit. Akses Oecusse perlu direncanakan terpisah.',
      estimatedCost: 'Sedang hingga tinggi tergantung akses Oecusse dan transfer lokal',
    },
    tet: {
      summary: 'Edifísiu garnisaun tuan iha foho kotuk Pante Macassar, koñesidu hanesan situ kolonial no pontu vista.',
      transportNote: 'Uza Pante Macassar hanesan base no arranja transporte lokal ka guia ba lokal foho. Asesu Oekusi presiza planeia separadamente.',
    },
    pt: {
      summary: 'Antigo edifício de guarnição numa colina atrás de Pante Macassar, conhecido como sítio colonial e miradouro.',
      transportNote: 'Use Pante Macassar como base e organize transporte local ou guia para a colina. Planeie o acesso a Oecusse separadamente.',
      estimatedCost: 'Médio a alto dependendo do acesso a Oecusse e transferência local',
    },
  },
  kutet_hiking_area: {
    id: {
      summary: 'Area hutan lebat dan jalur desa di Oecusse dengan air terjun, panorama gunung, dan koneksi antar-desa tradisional.',
      transportNote: 'Rencanakan akses Oecusse dulu, lalu atur pemandu lokal dan transportasi dari Pante Macassar atau desa sekitar.',
      estimatedCost: 'Sedang hingga tinggi tergantung pemandu, kendaraan, dan akses Oecusse',
    },
    tet: {
      summary: 'Área ai-fuan diak no dalan suku iha Oekusi ho bee-manas, panorama foho, no ligasaun entre-suku tradisionál.',
      transportNote: 'Planeia asesu Oekusi uluk, hafoin arranja guia lokal no transporte husi Pante Macassar ka suku besik.',
    },
    pt: {
      summary: 'Área de selva densa e trilhos de aldeias em Oecusse com cascatas, panoramas de montanha e ligações entre aldeias tradicionais.',
      transportNote: 'Planeie primeiro o acesso a Oecusse, depois organize guia local e transporte desde Pante Macassar ou aldeias próximas.',
      estimatedCost: 'Médio a alto dependendo de guia, veículo e acesso a Oecusse',
    },
  },
  k41_dive_site: {
    id: {
      summary: 'Situs diving dan snorkeling pantai di pesisir utara sekitar kilometer 41 dari Dili, dikenal dengan akses pantai, karang, ikan, dan dinding bawah laut.',
      transportNote: 'Pergi ke arah timur dari Dili melalui jalan pesisir utara dengan kendaraan pribadi, taksi yang diatur, atau transportasi arah timur, lalu konfirmasi titik masuk pantai secara lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, operator diving, dan peralatan',
    },
    tet: {
      summary: 'Situ mergulhu no snorkeling tasi-ibun iha kosta norte besik kilómetru 41 husi Dili, koñesidu ho asesu tasi-ibun, koral, ikan, no didin bee-okos.',
      transportNote: 'Bá loro-sa\'e husi Dili liu estrada kosta norte ho karreta privadu, taxi arranjadu, ka transporte ba loro-sa\'e, hafoin konfirma pontu tama tasi-ibun lokalmente.',
    },
    pt: {
      summary: 'Local de mergulho e snorkeling na costa norte, cerca do quilómetro 41 a partir de Díli, conhecido por entrada pela praia, coral, peixes e parede submarina.',
      transportNote: 'Viaje para leste de Díli pela estrada costeira norte em veículo privado, táxi combinado ou transporte para leste, depois confirme localmente o ponto exato de entrada na praia.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia, operador de mergulho e equipamento',
    },
  },
  bobs_rock_behau: {
    id: {
      summary: 'Area diving pesisir utara dekat Behau dengan karang, ikan karang, nudibranch, dan banyak rekaman media terbuka dari Wikimedia Commons.',
      transportNote: 'Pergi ke arah timur dari Dili menuju Manatuto/Behau dengan kendaraan pribadi atau transportasi yang diatur, lalu gunakan panduan diving lokal untuk titik masuk.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, operator diving, dan peralatan',
    },
    tet: {
      summary: 'Área mergulhu kosta norte besik Behau ho koral, ikan rekifi, nudibranch, no rejisto media loke barak husi Wikimedia Commons.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Manatuto/Behau ho karreta privadu ka transporte arranjadu, hafoin uza orientasaun mergulhu lokal ba pontu tama.',
    },
    pt: {
      summary: 'Área de mergulho na costa norte perto de Behau, com coral, peixes de recife, nudibrânquios e muitos registos abertos no Wikimedia Commons.',
      transportNote: 'Viaje para leste de Díli em direção a Manatuto/Behau com veículo privado ou transporte combinado, depois use orientação local de mergulho para o ponto de entrada.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia, operador de mergulho e equipamento',
    },
  },
  berloi_waterfall: {
    id: {
      summary: 'Air terjun kecil di Fatisi, Laulara, Aileu, cocok sebagai perjalanan alam dari Dili saat kondisi jalan dan air mendukung.',
      transportNote: 'Gunakan kendaraan pribadi atau pengemudi lokal dari Dili/Aileu dan konfirmasi akses dengan komunitas sekitar sebelum berkunjung.',
      estimatedCost: 'Sedang tergantung kendaraan dan pengaturan pemandu lokal',
    },
    tet: {
      summary: 'Wewalu ki\'ik iha Fatisi, Laulara, Aileu, diak hanesan viajen naturál husi Dili bainhira kondisaun estrada no bee favorável.',
      transportNote: 'Uza karreta privadu ka kondutór lokal husi Dili/Aileu no konfirma asesu ho komunidade besik antes de vizita.',
    },
    pt: {
      summary: 'Pequena cascata em Fatisi, Laulara, Aileu, adequada para uma viagem de natureza a partir de Díli quando a estrada e a água estão favoráveis.',
      transportNote: 'Use veículo privado ou motorista local a partir de Díli/Aileu e confirme o acesso com comunidades próximas antes da visita.',
      estimatedCost: 'Médio dependendo de veículo e guia local',
    },
  },
  bandeira_waterfall: {
    id: {
      summary: 'Air terjun tinggi dekat Atsabe di Ermera, sering disebut sebagai atraksi alam yang mengesankan saat musim hujan.',
      transportNote: 'Pergi ke arah Letefoho/Atsabe dengan kendaraan pribadi atau pengemudi lokal dan konfirmasi akses setempat sebelum mendekati air terjun.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan kondisi jalan',
    },
    tet: {
      summary: 'Wewalu aas besik Atsabe iha Ermera, dala barak temi hanesan atrasaun naturál impresionante iha tempu udan.',
      transportNote: 'Bá ba Letefoho/Atsabe ho karreta privadu ka kondutór lokal no konfirma asesu lokal antes proximu wewalu.',
    },
    pt: {
      summary: 'Cascata alta perto de Atsabe, em Ermera, frequentemente destacada como atração natural impressionante na época chuvosa.',
      transportNote: 'Viaje em direção a Letefoho/Atsabe com veículo privado ou motorista local e confirme o acesso local antes de se aproximar da cascata.',
      estimatedCost: 'Médio a alto dependendo de veículo, guia e condições da estrada',
    },
  },
  baguia_mountain_town: {
    id: {
      summary: 'Kota pegunungan bersejarah di Baucau, cocok sebagai singgahan dataran tinggi dekat kawasan Matebian.',
      transportNote: 'Pergi ke timur melalui Baucau lalu lanjut ke pedalaman dengan kendaraan pribadi, transportasi lokal, atau pengemudi yang diatur. Konfirmasi kondisi jalan dan waktu pulang secara lokal.',
      estimatedCost: 'Sedang hingga tinggi tergantung kendaraan dan pengaturan lokal',
    },
    tet: {
      summary: 'Vila foho istóriku iha Baucau, diak hanesan paradu rai-aas besik área Matebian.',
      transportNote: 'Bá loro-sa\'e liu Baucau hafoin kontinua ba interior ho karreta privadu, transporte lokal, ka kondutór arranjadu. Konfirma kondisaun estrada no oras fila lokalmente.',
    },
    pt: {
      summary: 'Vila histórica de montanha no município de Baucau, útil como paragem de altitude perto da região do Matebian.',
      transportNote: 'Viaje para leste via Baucau e continue para o interior em veículo privado, transporte local ou motorista combinado. Confirme localmente a estrada e o regresso.',
      estimatedCost: 'Médio a alto dependendo de veículo e arranjos locais',
    },
  },
  maubara_church: {
    id: {
      summary: 'Gereja bersejarah di Maubara, sering digabungkan dengan Maubara Fort dan perjalanan pesisir barat dari Dili.',
      transportNote: 'Pergi ke barat dari Dili menuju Liquica dan Maubara dengan kendaraan pribadi atau transportasi barat yang dikonfirmasi lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Igreja istóriku iha Maubara, dala barak kombina ho Maubara Fort no viajen kosta loro-monu husi Dili.',
      transportNote: 'Bá loro-monu husi Dili ba Liquiça no Maubara ho karreta privadu ka transporte loro-monu konfirmadu lokalmente.',
    },
    pt: {
      summary: 'Igreja histórica em Maubara, frequentemente combinada com o Forte de Maubara e a estrada costeira oeste desde Díli.',
      transportNote: 'Viaje para oeste de Díli em direção a Liquiçá e Maubara por veículo privado ou transporte local confirmado.',
      estimatedCost: 'Baixo a médio dependendo do transporte',
    },
  },
  fatubessi_highlands: {
    id: {
      summary: 'Area dataran tinggi indah di Ermera dengan jalan pegunungan, lanskap kopi, dan pemandangan desa.',
      transportNote: 'Pergi dari Dili menuju Gleno/Ermera/Hatulia dengan kendaraan pribadi atau transportasi lokal yang dikonfirmasi. Cek kondisi jalan sebelum berkunjung.',
      estimatedCost: 'Sedang tergantung kendaraan dan pengaturan lokal',
    },
    tet: {
      summary: 'Área rai-aas furak iha Ermera ho estrada foho, paisajen kafé, no vista suku.',
      transportNote: 'Bá husi Dili ba Gleno/Ermera/Hatulia ho karreta privadu ka transporte lokal konfirmadu. Verifika kondisaun estrada antes de vizita.',
    },
    pt: {
      summary: 'Área de altitude em Ermera com estradas de montanha, paisagens de café e vistas de aldeias.',
      transportNote: 'Viaje de Díli para Gleno/Ermera/Hatulia por veículo privado ou transporte local confirmado. Verifique a estrada antes da visita.',
      estimatedCost: 'Médio dependendo de veículo e arranjos locais',
    },
  },
  bobonaro_church: {
    id: {
      summary: 'Gereja Immaculate Conception di Bobonaro, landmark budaya di dataran tinggi barat.',
      transportNote: 'Pergi ke barat dari Dili menuju Maliana/Bobonaro dengan kendaraan pribadi atau transportasi lokal yang dikonfirmasi. Cek kondisi jalan dan waktu pulang.',
      estimatedCost: 'Sedang hingga tinggi tergantung moda transportasi',
    },
    tet: {
      summary: 'Igreja Immaculate Conception iha Bobonaro, marku kulturál iha rai-aas loro-monu.',
      transportNote: 'Bá loro-monu husi Dili ba Maliana/Bobonaro ho karreta privadu ka transporte lokal konfirmadu. Verifika kondisaun estrada no oras fila.',
    },
    pt: {
      summary: 'Igreja da Imaculada Conceição em Bobonaro, marco cultural nas terras altas ocidentais.',
      transportNote: 'Viaje para oeste de Díli em direção a Maliana/Bobonaro por veículo privado ou transporte local confirmado. Verifique a estrada e o regresso.',
      estimatedCost: 'Médio a alto dependendo do transporte',
    },
  },
  soibada_aitara: {
    id: {
      summary: 'Situs ziarah di Soibada yang terkait dengan Nossa Senhora de Aitara dan tradisi pohon sakral bersejarah.',
      transportNote: 'Pergi dari Dili atau Manatuto menuju Soibada dengan kendaraan pribadi atau transportasi lokal yang diatur. Konfirmasi kondisi jalan dan panduan lokal.',
      estimatedCost: 'Sedang tergantung kendaraan dan pengaturan lokal',
    },
    tet: {
      summary: 'Situ peregrinasaun iha Soibada ligadu ho Nossa Senhora de Aitara no tradisaun ai sagradu istóriku.',
      transportNote: 'Bá husi Dili ka Manatuto ba Soibada ho karreta privadu ka transporte lokal arranjadu. Konfirma kondisaun estrada no orientasaun lokal.',
    },
    pt: {
      summary: 'Local de peregrinação em Soibada associado a Nossa Senhora de Aitara e à tradição de uma árvore sagrada histórica.',
      transportNote: 'Viaje de Díli ou Manatuto para Soibada por veículo privado ou transporte local combinado. Confirme a estrada e orientação local.',
      estimatedCost: 'Médio dependendo de veículo e arranjos locais',
    },
  },
  ainaro_church_town: {
    id: {
      summary: 'Kota dataran tinggi di selatan Maubisse dengan gereja besar dan akses menuju Hato Builico, Ainaro, serta rute pantai selatan.',
      transportNote: 'Pergi ke selatan dari Dili melalui Aileu dan Maubisse dengan transportasi regional, kendaraan pribadi, atau pengemudi yang diatur. Konfirmasi kondisi jalan dan waktu pulang.',
      estimatedCost: 'Sedang tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Vila rai-aas iha sul Maubisse ho igreja boot no asesu ba Hato Builico, Ainaro, no rutu kosta sul.',
      transportNote: 'Bá sul husi Dili liu Aileu no Maubisse ho transporte rejionál, karreta privadu, ka kondutór arranjadu. Konfirma kondisaun estrada no oras fila.',
    },
    pt: {
      summary: 'Vila de altitude a sul de Maubisse com igreja proeminente e acesso a Hato Builico, Ainaro e rotas da costa sul.',
      transportNote: 'Viaje para sul de Díli por Aileu e Maubisse em transporte regional, veículo privado ou motorista combinado. Confirme a estrada e o regresso.',
      estimatedCost: 'Médio dependendo de transporte partilhado ou privado',
    },
  },
  karabela_beach: {
    id: {
      summary: 'Pantai tenang di area Vemasse dengan lanskap pesisir terbuka dan dokumentasi foto pantai dari Wikimedia Commons.',
      transportNote: 'Pergi ke timur dari Dili menuju Manatuto/Baucau dan konfirmasi akses pesisir lokal di sekitar Vemasse atau Karabela.',
      estimatedCost: 'Rendah hingga sedang tergantung transportasi bersama atau pribadi',
    },
    tet: {
      summary: 'Tasi-ibun kalmu iha área Vemasse ho paisajen kosta loke no dokumentasaun foto tasi-ibun husi Wikimedia Commons.',
      transportNote: 'Bá loro-sa\'e husi Dili ba Manatuto/Baucau no konfirma asesu kosta lokal besik Vemasse ka Karabela.',
    },
    pt: {
      summary: 'Praia tranquila na zona de Vemasse com paisagem costeira aberta e fotografias documentadas no Wikimedia Commons.',
      transportNote: 'Viaje para leste de Díli em direção a Manatuto/Baucau e confirme localmente o acesso costeiro perto de Vemasse ou Karabela.',
      estimatedCost: 'Baixo a médio dependendo de transporte partilhado ou privado',
    },
  },
  liquica_beach: {
    id: {
      summary: 'Area pantai pesisir barat di sekitar kota Liquica, cocok untuk singgahan pantai singkat dari Dili.',
      transportNote: 'Pergi ke barat dari Dili menuju Liquica dengan kendaraan pribadi, taksi yang diatur, atau transportasi bersama yang dikonfirmasi lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Área tasi-ibun kosta loro-monu besik sidade Liquiça, diak ba paradu tasi badak husi Dili.',
      transportNote: 'Bá loro-monu husi Dili ba Liquiça ho karreta privadu, taxi arranjadu, ka transporte hamutuk konfirmadu lokalmente.',
    },
    pt: {
      summary: 'Área de praia na costa oeste em redor de Liquiçá, adequada para uma paragem costeira curta desde Díli.',
      transportNote: 'Viaje para oeste de Díli até Liquiçá por veículo privado, táxi combinado ou transporte partilhado confirmado localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  maubara_beach: {
    id: {
      summary: 'Area pantai di sekitar Maubara yang bisa digabungkan dengan Maubara Fort, Maubara Church, dan perjalanan pesisir barat.',
      transportNote: 'Pergi ke barat dari Dili melewati Liquica menuju Maubara dengan kendaraan pribadi atau transportasi lokal yang dikonfirmasi.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Área tasi-ibun besik Maubara ne\'ebé bele kombina ho Maubara Fort, Maubara Church, no viajen kosta loro-monu.',
      transportNote: 'Bá loro-monu husi Dili liu Liquiça ba Maubara ho karreta privadu ka transporte lokal konfirmadu.',
    },
    pt: {
      summary: 'Área de praia em Maubara, combinável com o Forte de Maubara, a Igreja de Maubara e a estrada costeira oeste.',
      transportNote: 'Viaje para oeste de Díli via Liquiçá até Maubara por veículo privado ou transporte local confirmado.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  tibar_bay: {
    id: {
      summary: 'Teluk di barat Dili dengan pemandangan garis pantai, mangrove, dan lanskap pesisir yang mudah dicapai lewat jalan.',
      transportNote: 'Pergi ke barat dari Dili menuju Tibar dengan taksi, kendaraan pribadi, atau transportasi barat yang dikonfirmasi lokal. Perhatikan pekerjaan pelabuhan dan titik berhenti aman.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Baía iha loro-monu Dili ho vista kosta, mangrove, no rai-fuik kosta ne\'ebé fasil asesu liu estrada.',
      transportNote: 'Bá loro-monu husi Dili ba Tibar ho taxi, karreta privadu, ka transporte loro-monu konfirmadu lokalmente. Tau matan ba servisu portu no pontu para seguru.',
    },
    pt: {
      summary: 'Baía a oeste de Díli com vistas da costa, mangais e paisagem costeira acessível pela estrada.',
      transportNote: 'Viaje para oeste de Díli até Tibar por táxi, veículo privado ou transporte local confirmado. Verifique obras portuárias e pontos seguros de paragem.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  ulmera_beach: {
    id: {
      summary: 'Area pantai pesisir barat dekat Ulmera, cocok sebagai perjalanan pantai singkat dari Dili.',
      transportNote: 'Pergi ke barat dari Dili melewati Tibar menuju Ulmera dengan kendaraan pribadi, taksi yang diatur, atau transportasi bersama yang dikonfirmasi lokal.',
      estimatedCost: 'Rendah hingga sedang tergantung moda transportasi',
    },
    tet: {
      summary: 'Área tasi-ibun kosta loro-monu besik Ulmera, diak hanesan viajen tasi badak husi Dili.',
      transportNote: 'Bá loro-monu husi Dili liu Tibar ba Ulmera ho karreta privadu, taxi arranjadu, ka transporte hamutuk konfirmadu lokalmente.',
    },
    pt: {
      summary: 'Área de praia na costa oeste perto de Ulmera, adequada para uma viagem costeira curta desde Díli.',
      transportNote: 'Viaje para oeste de Díli passando por Tibar até Ulmera por veículo privado, táxi combinado ou transporte partilhado confirmado localmente.',
      estimatedCost: 'Baixo a médio dependendo do modo de transporte',
    },
  },
  default: {
    id: {
      difficulty: {
        Easy: 'Mudah',
        Medium: 'Sedang',
        Hard: 'Sulit',
        'Easy to medium': 'Mudah hingga sedang',
        'Medium to hard': 'Sedang hingga sulit',
      },
    },
    pt: {
      difficulty: {
        Easy: 'Fácil',
        Medium: 'Médio',
        Hard: 'Difícil',
        'Easy to medium': 'Fácil a médio',
        'Medium to hard': 'Médio a difícil',
      },
    },
  },
};

const categoryTranslations = {
  id: {
    'Landmark & Viewpoint': 'Landmark & Pemandangan',
    'Beach & Coast': 'Pantai & Pesisir',
    'Nature & Adventure': 'Alam & Petualangan',
    'Diving & Marine Life': 'Diving & Biota Laut',
    'History & Memorial': 'Sejarah & Memorial',
    'Heritage & Colonial': 'Warisan & Kolonial',
    'Religious Site': 'Situs Keagamaan',
    'Culture & Market': 'Budaya & Pasar',
    'Island & Marine Tourism': 'Pulau & Wisata Bahari',
  },
  pt: {
    'Landmark & Viewpoint': 'Marco & Miradouro',
    'Beach & Coast': 'Praia & Costa',
    'Nature & Adventure': 'Natureza & Aventura',
    'Diving & Marine Life': 'Mergulho & Vida Marinha',
    'History & Memorial': 'História & Memorial',
    'Heritage & Colonial': 'Património & Colonial',
    'Religious Site': 'Local Religioso',
    'Culture & Market': 'Cultura & Mercado',
    'Island & Marine Tourism': 'Ilha & Turismo Marinho',
  },
  tet: {
    'Landmark & Viewpoint': 'Marku & Fatin Haree',
    'Beach & Coast': 'Tasi-ibun & Kosta',
    'Nature & Adventure': 'Natureza & Aventura',
    'Diving & Marine Life': 'Merkulu & Moris Tasi',
    'History & Memorial': 'Istória & Memorial',
    'Heritage & Colonial': 'Patrimóniu & Kolonial',
    'Religious Site': 'Fatin Relijiozu',
    'Culture & Market': 'Kultura & Merkadu',
    'Island & Marine Tourism': 'Ilha & Turizmu Tasi',
  },
};

const routeTranslations = {
  id: {
    microlet: 'microlet',
    regional_bus: 'bus regional',
    taxi_or_private_vehicle: 'taksi atau kendaraan pribadi',
    ferry_or_boat: 'feri atau kapal',
    ferry_or_flight_planning: 'feri atau penerbangan (perlu rencana)',
    intercity_bus: 'bus antarkota',
    private_vehicle_4wd: 'kendaraan pribadi 4WD',
    intercity_private_vehicle_4wd_boat: 'bus antarkota / kendaraan pribadi 4WD / kapal',
    private_vehicle_or_shared_transport: 'kendaraan pribadi atau transportasi bersama',
    'Negotiated fare; confirm before departure': 'Tarif negosiasi; konfirmasi sebelum berangkat',
    'Public ferry commonly reported around 5 USD one way; speed boats cost more': 'Feri publik umumnya dilaporkan sekitar 5 USD sekali jalan; speed boat lebih mahal',
    'Confirm current ferry or flight fare before travel': 'Konfirmasi tarif feri atau penerbangan terkini sebelum bepergian',
    'Around 5 USD is publicly reported; verify at Becora Terminal': 'Sekitar 5 USD dilaporkan publik; verifikasi di Terminal Becora',
    'Depends on hired vehicle, guide, and overnight plan': 'Tergantung kendaraan sewaan, pemandu, dan rencana menginap',
    'High variance; confirm vehicle, overnight stay, and small boat locally': 'Sangat bervariasi; konfirmasi kendaraan, menginap, dan kapal kecil secara lokal',
    'Verify locally; private vehicle/tour is more reliable for tourists': 'Verifikasi secara lokal; kendaraan pribadi/tur lebih andal untuk turis',
    'Destination access route; path approximate': 'Rute akses destinasi; jalur perkiraan',
    'Public transport note; sea path approximate': 'Catatan transportasi publik; jalur laut perkiraan',
    'Public transport planning note; sea path approximate': 'Catatan perencanaan transportasi publik; jalur laut perkiraan',
    'Public terminal/destination data; path geometry approximate': 'Data terminal/destinasi publik; geometri jalur perkiraan',
    'Official itinerary guidance; road geometry approximate': 'Panduan rute resmi; geometri jalan perkiraan',
    'Official destination access note; path geometry approximate': 'Catatan akses destinasi resmi; geometri jalur perkiraan',
    'Destination access guidance; path geometry approximate': 'Panduan akses destinasi; geometri jalur perkiraan',
    'Regional bus service; confirm departure time at Taibessi Terminal': 'Layanan bus regional; konfirmasi waktu berangkat di Terminal Taibessi',
    'Regional bus service; confirm morning departure at Taibessi Terminal': 'Layanan bus regional; konfirmasi keberangkatan pagi di Terminal Taibessi',
    'Regional bus service; confirm departure time at Becora Terminal': 'Layanan bus regional; konfirmasi waktu berangkat di Terminal Becora',
    'Regional bus service; confirm departure time at Tasi Tolu Terminal': 'Layanan bus regional; konfirmasi waktu berangkat di Terminal Tasi Tolu',
    'Regional bus service; confirm early departure at Becora Terminal': 'Layanan bus regional; konfirmasi keberangkatan pagi-pagi di Terminal Becora',
    'Regional bus service; confirm early departure at Taibessi Terminal': 'Layanan bus regional; konfirmasi keberangkatan pagi-pagi di Terminal Taibessi',
    'Flexible': 'Fleksibel',
    'Schedules change; confirm with ferry/operator before travel': 'Jadwal bisa berubah; konfirmasi dengan feri/operator sebelum bepergian',
    'Public schedules change; verify Dili Port, operator, or local travel office before departure': 'Jadwal publik bisa berubah; verifikasi di Pelabuhan Dili, operator, atau kantor perjalanan lokal sebelum berangkat',
    'Departures are informal; arrive early and confirm locally': 'Keberangkatan bersifat informal; datang lebih awal dan konfirmasi secara lokal',
    'Plan as a multi-day trip; start from Dili in the morning': 'Rencanakan sebagai perjalanan beberapa hari; berangkat dari Dili pagi hari',
    'Multi-stage trip; multi-day travel recommended': 'Perjalanan bertahap; disarankan perjalanan beberapa hari',
    'Flexible if private; public transport requires local confirmation': 'Fleksibel jika pribadi; transportasi publik perlu konfirmasi lokal',
    '0.25 USD per trip': '0,25 USD per perjalanan',
    'Daylight operation, no fixed timetable or stops': 'Beroperasi siang hari, tanpa jadwal atau pemberhentian tetap',
    'Public Dili microlet route map': 'Peta rute microlet publik Dili',
    'Public Transport Master Plan regional route': 'Rute regional dari Master Plan Transportasi Publik',
    'Central Dili to Cristo Rei': 'Pusat Dili ke Cristo Rei',
    'Dili Port to Atauro Island': 'Pelabuhan Dili ke Pulau Atauro',
    'Dili Port to Oecusse / Pante Macassar': 'Pelabuhan Dili ke Oecusse / Pante Macassar',
    'Becora Terminal to Baucau': 'Terminal Becora ke Baucau',
    'Dili to Maubisse and Hato Builico': 'Dili ke Maubisse dan Hato Builico',
    'Dili to Jaco Island via Tutuala and Valu': 'Dili ke Pulau Jaco via Tutuala dan Valu',
    'Dili West Coast to Maubara and Balibo': 'Pesisir Barat Dili ke Maubara dan Balibo',
    'Dare / mountain road': 'Dare / jalan pegunungan',
    'Gleno road': 'Jalan Gleno',
    'Tibar / west coast road': 'Tibar / jalan pesisir barat',
    'Metinaro / east coast road': 'Metinaro / jalan pesisir timur',
    'Cristo Rei is a short Dili trip. Walking steps are required near the statue.': 'Cristo Rei dekat dari pusat Dili. Anda perlu menaiki anak tangga di dekat patung.',
    'Boats are weather dependent. No afternoon boats unless privately arranged according to operator guidance.': 'Kapal bergantung pada cuaca. Menurut panduan operator, tidak ada kapal sore kecuali diatur secara pribadi.',
    'Oecusse is an exclave, so travel requires careful schedule and document checks. Public references describe ferry links from Dili, but current days and fares must be confirmed locally.': 'Oecusse adalah eksklave, jadi periksa jadwal dan dokumen perjalanan dengan teliti. Sumber publik menyebutkan adanya feri dari Dili, tetapi hari dan tarif terkini harus dikonfirmasi secara lokal.',
    'Becora is commonly associated with eastern routes including Baucau, Viqueque, and Lospalos.': 'Becora umumnya dipakai untuk rute timur, termasuk Baucau, Viqueque, dan Lospalos.',
    'Tourism Timor-Leste recommends a strong 4WD vehicle for the central mountain itinerary.': 'Tourism Timor-Leste menyarankan kendaraan 4WD yang tangguh untuk rute pegunungan tengah.',
    'Official tourism guidance says the descent from Tutuala to Valu is steep and requires 4WD; Jaco is reached by small fishing boat.': 'Menurut panduan wisata resmi, jalan turun dari Tutuala ke Valu curam dan memerlukan 4WD; Jaco dicapai dengan perahu nelayan kecil.',
    'Use this as planning guidance only. Confirm road condition and transport availability locally.': 'Gunakan ini hanya sebagai panduan perencanaan. Konfirmasi kondisi jalan dan ketersediaan transportasi secara lokal.',
    microletNote: 'Microlet punya rute bernomor, tetapi tidak punya pemberhentian tetap. Lambaikan tangan untuk naik dan ketuk koin di dalam untuk turun.',
    regionalNote: 'Ringkasan rute bus regional berdasarkan data perencanaan transportasi publik Timor-Leste. Konfirmasi titik berangkat, tarif, dan waktu terbaru di terminal sebelum bepergian.',
    masterPlan: 'Master Plan mencatat {km} km dan sekitar {hours} jam.',
    jacoExtra: 'Pulau Jaco masih perlu lanjutan 4WD dan kapal dari Tutuala/Valu.',
  },
  pt: {
    microlet: 'microlet',
    regional_bus: 'autocarro regional',
    taxi_or_private_vehicle: 'táxi ou veículo privado',
    ferry_or_boat: 'ferry ou barco',
    ferry_or_flight_planning: 'ferry ou voo (planeamento necessário)',
    intercity_bus: 'autocarro intermunicipal',
    private_vehicle_4wd: 'veículo privado 4x4',
    intercity_private_vehicle_4wd_boat: 'autocarro intermunicipal / veículo privado 4x4 / barco',
    private_vehicle_or_shared_transport: 'veículo privado ou transporte partilhado',
    'Negotiated fare; confirm before departure': 'Tarifa negociada; confirme antes de partir',
    'Public ferry commonly reported around 5 USD one way; speed boats cost more': 'O ferry público é geralmente reportado em cerca de 5 USD por trajeto; lanchas rápidas custam mais',
    'Confirm current ferry or flight fare before travel': 'Confirme a tarifa atual de ferry ou voo antes de viajar',
    'Around 5 USD is publicly reported; verify at Becora Terminal': 'Cerca de 5 USD é reportado publicamente; confirme no Terminal Becora',
    'Depends on hired vehicle, guide, and overnight plan': 'Depende do veículo alugado, guia e plano de pernoita',
    'High variance; confirm vehicle, overnight stay, and small boat locally': 'Muito variável; confirme localmente veículo, pernoita e pequeno barco',
    'Verify locally; private vehicle/tour is more reliable for tourists': 'Confirme localmente; veículo privado/tour é mais fiável para turistas',
    'Destination access route; path approximate': 'Rota de acesso ao destino; trajeto aproximado',
    'Public transport note; sea path approximate': 'Nota de transporte público; trajeto marítimo aproximado',
    'Public transport planning note; sea path approximate': 'Nota de planeamento de transporte público; trajeto marítimo aproximado',
    'Public terminal/destination data; path geometry approximate': 'Dados públicos de terminal/destino; geometria do trajeto aproximada',
    'Official itinerary guidance; road geometry approximate': 'Orientação oficial de itinerário; geometria da estrada aproximada',
    'Official destination access note; path geometry approximate': 'Nota oficial de acesso ao destino; geometria do trajeto aproximada',
    'Destination access guidance; path geometry approximate': 'Orientação de acesso ao destino; geometria do trajeto aproximada',
    'Regional bus service; confirm departure time at Taibessi Terminal': 'Serviço de autocarro regional; confirme a hora de partida no Terminal Taibessi',
    'Regional bus service; confirm morning departure at Taibessi Terminal': 'Serviço de autocarro regional; confirme a partida da manhã no Terminal Taibessi',
    'Regional bus service; confirm departure time at Becora Terminal': 'Serviço de autocarro regional; confirme a hora de partida no Terminal Becora',
    'Regional bus service; confirm departure time at Tasi Tolu Terminal': 'Serviço de autocarro regional; confirme a hora de partida no Terminal Tasi Tolu',
    'Regional bus service; confirm early departure at Becora Terminal': 'Serviço de autocarro regional; confirme a partida matinal no Terminal Becora',
    'Regional bus service; confirm early departure at Taibessi Terminal': 'Serviço de autocarro regional; confirme a partida matinal no Terminal Taibessi',
    'Flexible': 'Flexível',
    'Schedules change; confirm with ferry/operator before travel': 'Os horários mudam; confirme com o ferry/operador antes de viajar',
    'Public schedules change; verify Dili Port, operator, or local travel office before departure': 'Os horários públicos mudam; confirme no Porto de Díli, operador ou agência de viagens local antes de partir',
    'Departures are informal; arrive early and confirm locally': 'As partidas são informais; chegue cedo e confirme localmente',
    'Plan as a multi-day trip; start from Dili in the morning': 'Planeie como uma viagem de vários dias; parta de Díli de manhã',
    'Multi-stage trip; multi-day travel recommended': 'Viagem em várias etapas; recomenda-se viagem de vários dias',
    'Flexible if private; public transport requires local confirmation': 'Flexível se privado; transporte público requer confirmação local',
    '0.25 USD per trip': '0,25 USD por viagem',
    'Daylight operation, no fixed timetable or stops': 'Operação durante o dia, sem horário ou paragens fixas',
    'Public Dili microlet route map': 'Mapa público das rotas de microlet de Díli',
    'Public Transport Master Plan regional route': 'Rota regional do Plano Diretor de Transporte Público',
    'Central Dili to Cristo Rei': 'Centro de Díli ao Cristo Rei',
    'Dili Port to Atauro Island': 'Porto de Díli à Ilha de Atauro',
    'Dili Port to Oecusse / Pante Macassar': 'Porto de Díli a Oecusse / Pante Macassar',
    'Becora Terminal to Baucau': 'Terminal de Becora a Baucau',
    'Dili to Maubisse and Hato Builico': 'Díli a Maubisse e Hato Builico',
    'Dili to Jaco Island via Tutuala and Valu': 'Díli à Ilha de Jaco via Tutuala e Valu',
    'Dili West Coast to Maubara and Balibo': 'Costa Oeste de Díli a Maubara e Balibo',
    'Dare / mountain road': 'Dare / estrada de montanha',
    'Gleno road': 'Estrada de Gleno',
    'Tibar / west coast road': 'Tibar / estrada da costa oeste',
    'Metinaro / east coast road': 'Metinaro / estrada da costa leste',
    'Cristo Rei is a short Dili trip. Walking steps are required near the statue.': 'O Cristo Rei é uma viagem curta a partir de Díli. É preciso subir degraus junto à estátua.',
    'Boats are weather dependent. No afternoon boats unless privately arranged according to operator guidance.': 'Os barcos dependem do tempo. Segundo os operadores, não há barcos à tarde, exceto se combinados em privado.',
    'Oecusse is an exclave, so travel requires careful schedule and document checks. Public references describe ferry links from Dili, but current days and fares must be confirmed locally.': 'Oecusse é um enclave, por isso a viagem exige verificar bem horários e documentos. Fontes públicas referem ligações de ferry a partir de Díli, mas os dias e as tarifas atuais têm de ser confirmados localmente.',
    'Becora is commonly associated with eastern routes including Baucau, Viqueque, and Lospalos.': 'Becora está normalmente associado às rotas do leste, incluindo Baucau, Viqueque e Lospalos.',
    'Tourism Timor-Leste recommends a strong 4WD vehicle for the central mountain itinerary.': 'A Tourism Timor-Leste recomenda um veículo 4x4 robusto para o itinerário das montanhas centrais.',
    'Official tourism guidance says the descent from Tutuala to Valu is steep and requires 4WD; Jaco is reached by small fishing boat.': 'Segundo a orientação turística oficial, a descida de Tutuala a Valu é íngreme e exige 4x4; chega-se a Jaco num pequeno barco de pesca.',
    'Use this as planning guidance only. Confirm road condition and transport availability locally.': 'Use isto apenas como orientação de planeamento. Confirme localmente o estado da estrada e a disponibilidade de transporte.',
    microletNote: 'Os microlets têm rotas numeradas, mas não têm paragens fixas. Acene para entrar e bata uma moeda no interior para sair.',
    regionalNote: 'Resumo de rota de autocarro regional baseado em dados de planeamento do transporte público de Timor-Leste. Confirme o ponto de partida, tarifa e horário no terminal antes de viajar.',
    masterPlan: 'O Plano Diretor lista {km} km e cerca de {hours} horas.',
    jacoExtra: 'A Ilha de Jaco ainda exige continuação em 4x4 e barco a partir de Tutuala/Valu.',
  },
  tet: {
    microlet: 'microlet',
    regional_bus: 'bus rejionál',
    taxi_or_private_vehicle: 'taxi ka karreta privadu',
    ferry_or_boat: 'ferry ka barka',
    ferry_or_flight_planning: 'ferry ka voo (presiza planeamentu)',
    intercity_bus: 'bus inter-munisípiu',
    private_vehicle_4wd: 'karreta privadu 4WD',
    intercity_private_vehicle_4wd_boat: 'bus inter-munisípiu / karreta privadu 4WD / barka',
    private_vehicle_or_shared_transport: 'karreta privadu ka transporte hamutuk',
    'Negotiated fare; confirm before departure': 'Tarifa negosiadu; konfirma antes de sai',
    'Public ferry commonly reported around 5 USD one way; speed boats cost more': 'Ferry publiku normalmente besik 5 USD dalan ida; boat lalais folin boot liu',
    'Confirm current ferry or flight fare before travel': 'Konfirma tarifa ferry ka voo atuál antes de viajen',
    'Around 5 USD is publicly reported; verify at Becora Terminal': 'Besik 5 USD rihun publiku; konfirma iha Terminal Becora',
    'Depends on hired vehicle, guide, and overnight plan': 'Tuir karreta aluga, guia no planu kalan',
    'High variance; confirm vehicle, overnight stay, and small boat locally': 'Muda barak; konfirma karreta, kalan iha ne\'ebá no barka ki\'ik lokalmente',
    'Verify locally; private vehicle/tour is more reliable for tourists': 'Konfirma lokalmente; karreta privadu/tour fiavel liu ba turista',
    'Destination access route; path approximate': 'Rutu asesu destinasaun; dalan aproximadu',
    'Public transport note; sea path approximate': 'Nota transporte publiku; dalan tasi aproximadu',
    'Public transport planning note; sea path approximate': 'Nota planeamentu transporte publiku; dalan tasi aproximadu',
    'Public terminal/destination data; path geometry approximate': 'Dadus terminal/destinasaun publiku; jeometria dalan aproximadu',
    'Official itinerary guidance; road geometry approximate': 'Orientasaun itineráriu ofisiál; jeometria estrada aproximadu',
    'Official destination access note; path geometry approximate': 'Nota asesu destinasaun ofisiál; jeometria dalan aproximadu',
    'Destination access guidance; path geometry approximate': 'Orientasaun asesu destinasaun; jeometria dalan aproximadu',
    'Regional bus service; confirm departure time at Taibessi Terminal': 'Servisu bus rejionál; konfirma oras sai iha Terminal Taibessi',
    'Regional bus service; confirm morning departure at Taibessi Terminal': 'Servisu bus rejionál; konfirma sai dader iha Terminal Taibessi',
    'Regional bus service; confirm departure time at Becora Terminal': 'Servisu bus rejionál; konfirma oras sai iha Terminal Becora',
    'Regional bus service; confirm departure time at Tasi Tolu Terminal': 'Servisu bus rejionál; konfirma oras sai iha Terminal Tasi Tolu',
    'Regional bus service; confirm early departure at Becora Terminal': 'Servisu bus rejionál; konfirma sai sedu iha Terminal Becora',
    'Regional bus service; confirm early departure at Taibessi Terminal': 'Servisu bus rejionál; konfirma sai sedu iha Terminal Taibessi',
    'Flexible': 'Flexível',
    'Schedules change; confirm with ferry/operator before travel': 'Horariu bele muda; konfirma ho ferry/operador antes de viajen',
    'Public schedules change; verify Dili Port, operator, or local travel office before departure': 'Horariu publiku bele muda; konfirma iha Portu Dili, operador ka eskritóriu viajen lokal antes de sai',
    'Departures are informal; arrive early and confirm locally': 'Sai informál; to\'o sedu no konfirma lokalmente',
    'Plan as a multi-day trip; start from Dili in the morning': 'Planeia hanesan viajen loron balun; hahu husi Dili iha dader',
    'Multi-stage trip; multi-day travel recommended': 'Viajen fase-balun; rekomenda viajen loron balun',
    'Flexible if private; public transport requires local confirmation': 'Flexível se privadu; transporte publiku presiza konfirmasaun lokal',
    '0.25 USD per trip': '0.25 USD ba viajen ida',
    'Daylight operation, no fixed timetable or stops': 'Servisu iha loron, la iha horariu ka paradu fixu',
    'Public Dili microlet route map': 'Mapa rutu microlet publiku Dili',
    'Public Transport Master Plan regional route': 'Rutu rejionál husi Master Plan Transporte Publiku',
    microletNote: 'Microlet iha rutu ho numeru, maibe la iha paradu fixu. Lambaik liman hodi sa\'e no baku moeda iha laran hodi sai.',
    regionalNote: 'Rezumu rutu bus rejionál bazeia ba dadus planeamentu transporte publiku Timor-Leste. Konfirma pontu sai, tarifa no horariu foun iha terminal antes de viajen.',
    masterPlan: 'Master Plan rejista {km} km no besik oras {hours}.',
    jacoExtra: 'Ilha Jaco sei presiza kontinuasaun 4WD no barka husi Tutuala/Valu.',
  },
};

const terminalTranslations = {
  becora_terminal: {
    id: { type: 'Terminal Bus Antarkota', direction: 'Timur', summary: 'Terminal transportasi sisi timur yang umum terkait layanan ke Manatuto, Baucau, Viqueque, dan Lospalos.' },
    pt: { type: 'Terminal de Autocarros Intermunicipais', direction: 'Leste', summary: 'Terminal de transporte do lado leste normalmente associado a serviços para Manatuto, Baucau, Viqueque e Lospalos.' },
    tet: { type: 'Terminal Bus Inter-Munisípiu', direction: 'Sae-Loro (Este)', summary: 'Terminal transporte parte sae-loro ne\'ebé konekta ho servisu ba Manatuto, Baucau, Viqueque no Lospalos.' },
  },
  taibessi_terminal: {
    id: { type: 'Terminal Bus Antarkota', direction: 'Tengah dan Selatan', summary: 'Titik transportasi Dili yang umum dipakai untuk rute tengah dan selatan seperti Aileu, Maubisse, Same, dan Suai.' },
    pt: { type: 'Terminal de Autocarros Intermunicipais', direction: 'Centro e Sul', summary: 'Ponto de transporte de Díli usado para rotas centrais e sul, como Aileu, Maubisse, Same e Suai.' },
    tet: { type: 'Terminal Bus Inter-Munisípiu', direction: 'Klaran no Sul', summary: 'Pontu transporte Dili ne\'ebé uza ba rutu klaran no sul hanesan Aileu, Maubisse, Same no Suai.' },
  },
  tasi_tolu_terminal: {
    id: { type: 'Terminal Bus Antarkota', direction: 'Barat', summary: 'Area transportasi gerbang barat untuk Liquica, Maubara, Maliana, Balibo, Batugade, dan perjalanan ke arah barat lain.' },
    pt: { type: 'Terminal de Autocarros Intermunicipais', direction: 'Oeste', summary: 'Área de transporte de entrada para oeste, incluindo Liquica, Maubara, Maliana, Balibo, Batugade e outras viagens para oeste.' },
    tet: { type: 'Terminal Bus Inter-Munisípiu', direction: 'Loro-Sa\'e Tun (Oeste)', summary: 'Área transporte gerbang loro-sa\'e-tun ba Liquiça, Maubara, Maliana, Balibo, Batugade no viajen seluk ba loro-sa\'e-tun.' },
  },
  dili_port: {
    id: { type: 'Titik Transportasi Laut', direction: 'Rute laut', summary: 'Titik transportasi laut untuk keberangkatan feri dan kapal termasuk Atauro, tergantung operator dan jadwal.' },
    pt: { type: 'Ponto de Transporte Marítimo', direction: 'Rota marítima', summary: 'Ponto de transporte marítimo usado para partidas de ferry e barco, incluindo Atauro, dependendo do operador e horário.' },
    tet: { type: 'Pontu Transporte Tasi', direction: 'Rutu tasi', summary: 'Pontu transporte tasi ba sai ferry no barka inklui Atauro, tuir operador no horariu.' },
  },
};

const commonTranslations = {
  id: {
    'Free entry': 'Gratis masuk',
    'Free': 'Gratis',
    'Free entry; gold coin donation optional': 'Gratis masuk; donasi sukarela',
    '$1 USD (Adults)': '$1 USD (Dewasa)',
    '$1 USD entry fee': 'Biaya masuk $1 USD',
    'Morning (06:00-08:30) or Sunset (16:30-18:30)': 'Pagi hari (06.00-08.30) atau Sore (16.30-18.30)',
    'Morning or late afternoon': 'Pagi atau sore hari',
    'Morning, late afternoon, or sunset': 'Pagi, sore, atau matahari terbenam',
    'Late afternoon for sunset & grilled fish': 'Sore hari untuk sunset & ikan bakar',
    'Daytime (09:00 - 17:00)': 'Siang hari (09.00 - 17.00)',
    'Daytime': 'Siang hari',
    'Tuesday to Saturday: 09:00 - 16:30 (Closed Sun/Mon)': 'Selasa - Sabtu: 09.00 - 16.30 (Tutup Min/Sen)',
    'Daily 07:00 - 18:00': 'Setiap hari 07.00 - 18.00',
    'Open daily 24 hours (best 15:00 - 20:00)': 'Buka 24 jam (terbaik 15.00 - 20.00)',
    'Open daily 24 hours (best in daylight: 06:00 - 18:30)': 'Buka 24 jam (terbaik siang hari: 06.00 - 18.30)',
    'May to November (Dry season & calm sea)': 'Mei - November (Musim kemarau & laut tenang)',
    'Medium to high depending on shared or private transport': 'Sedang hingga tinggi tergantung transportasi bersama atau pribadi',
    'Medium depending on vehicle and local arrangements': 'Sedang tergantung kendaraan dan pengaturan lokal',
    'Low inside Dili': 'Terjangkau di dalam Dili',
    'Low inside Dili ($0.25 microlet; $2-$5 coconut & grilled fish)': 'Terjangkau di Dili ($0,25 microlet; $2-$5 kelapa & ikan bakar)',
    'Morning or early afternoon': 'Pagi atau siang hari',
    'Dry season; start early with a local guide': 'Musim kemarau; mulai pagi-pagi dengan pemandu lokal',
    'Dry season; check sea condition and operator guidance': 'Musim kemarau; cek kondisi laut dan panduan operator',
    'Dry season, morning or late afternoon': 'Musim kemarau, pagi atau sore hari',
    'Dry season; morning or late afternoon': 'Musim kemarau; pagi atau sore hari',
    'Dry season and calm sea conditions': 'Musim kemarau dan kondisi laut tenang',
    'Dry season; check sea conditions': 'Musim kemarau; cek kondisi laut',
    'Dry season; morning or sunset': 'Musim kemarau; pagi atau matahari terbenam',
    'Daytime; combine with Liquica west-coast stops': 'Siang hari; gabungkan dengan pemberhentian pesisir barat Liquica',
    'Morning or late afternoon; dry season visibility is easier': 'Pagi atau sore hari; visibilitas lebih baik saat musim kemarau',
    'Morning or afternoon': 'Pagi atau siang hari',
    'May to November; morning departure from Dili': 'Mei hingga November; berangkat pagi dari Dili',
    'Dry season and daytime travel': 'Musim kemarau dan perjalanan siang hari',
    'May to November; start hike before sunrise with local guide': 'Mei hingga November; mulai hiking sebelum matahari terbit dengan pemandu lokal',
    'Dry season; start early with local guide': 'Musim kemarau; mulai pagi-pagi dengan pemandu lokal',
    'Dry season and clear weather': 'Musim kemarau dan cuaca cerah',
    'Dry season; local guide recommended': 'Musim kemarau; disarankan memakai pemandu lokal',
    'Dry season; multi-day trip recommended': 'Musim kemarau; disarankan perjalanan beberapa hari',
    'Dry season with local guide': 'Musim kemarau dengan pemandu lokal',
    'Dry season access; wet season changes water levels': 'Akses musim kemarau; musim hujan mengubah ketinggian air',
    'Dry season; plan with local guide and accommodation': 'Musim kemarau; rencanakan dengan pemandu lokal dan akomodasi',
    'Dry season; go with local guide': 'Musim kemarau; pergi dengan pemandu lokal',
    'May to November': 'Mei hingga November',
    'Dry season; daytime travel': 'Musim kemarau; perjalanan siang hari',
    'Dry season; plan transport carefully': 'Musim kemarau; rencanakan transportasi dengan cermat',
    'Dry season': 'Musim kemarau',
    'Daytime; combine with Liquica coast': 'Siang hari; gabungkan dengan pesisir Liquica',
    'Daytime; combine with Maubara Fort': 'Siang hari; gabungkan dengan Benteng Maubara',
    'Dry season; daytime or sunset': 'Musim kemarau; siang hari atau matahari terbenam',
    'Dry season or clear weather': 'Musim kemarau atau cuaca cerah',
    'Wet season or shortly after rain; confirm road and trail conditions': 'Musim hujan atau tak lama setelah hujan; konfirmasi kondisi jalan dan jalur',
    'Coffee harvest season or dry season road touring': 'Musim panen kopi atau perjalanan darat musim kemarau',
    'Dry season or coffee season': 'Musim kemarau atau musim kopi',
    'Wet season for stronger flow; confirm access and road conditions': 'Musim hujan untuk aliran lebih deras; konfirmasi akses dan kondisi jalan',
    'Dry season; daytime hiking with local guidance': 'Musim kemarau; hiking siang hari dengan panduan lokal',
    'Daytime; avoid Monday and Thursday when the pool is routinely drained for maintenance': 'Siang hari; hindari Senin dan Kamis karena kolam rutin dikeringkan untuk perawatan',
    'Dry season; avoid difficult wet-season roads': 'Musim kemarau; hindari jalan sulit saat musim hujan',
    'Sunday morning market; dry season for road travel': 'Pasar Minggu pagi; musim kemarau untuk perjalanan darat',
    'Daytime; confirm local access and religious-event timing': 'Siang hari; konfirmasi akses lokal dan waktu acara keagamaan',
    'Daytime; dry season for easier travel': 'Siang hari; musim kemarau untuk perjalanan lebih mudah',
    'Dry season; whale migration season for wildlife watching': 'Musim kemarau; musim migrasi paus untuk mengamati satwa liar',
    'Dry season; guided daytime visit': 'Musim kemarau; kunjungan siang hari dengan pemandu',
    'Dry season; guided day visits': 'Musim kemarau; kunjungan harian dengan pemandu',
    'Daytime; check opening hours locally': 'Siang hari; cek jam buka secara lokal',
    'Late afternoon or sunset': 'Sore hari atau matahari terbenam',
    'Ferry arrival days; daytime': 'Hari kedatangan feri; siang hari',
    'Dry season; start early for sunrise hikes': 'Musim kemarau; mulai pagi-pagi untuk hiking melihat matahari terbit',
    'Daytime or overnight stay': 'Siang hari atau menginap',
    'Dry season; October-November for peak pygmy blue whale migration viewing': 'Musim kemarau; Oktober-November untuk puncak migrasi paus biru kerdil',
    'Daytime; dry season': 'Siang hari; musim kemarau',
    'Dry season; guided hiking': 'Musim kemarau; hiking dengan pemandu',
    'Free island entry; eco-tour fee $2-$5': 'Masuk pulau gratis; biaya eco-tour $2-$5',
    'Daily 08:00 - 18:00': 'Setiap hari 08.00 - 18.00',
    'Ferries depart early morning from Dili Port (Thurs/Sat/Sun)': 'Feri berangkat pagi-pagi dari Pelabuhan Dili (Kam/Sab/Min)',
    'Free entry; $0.25 microlet or $5 taxi': 'Gratis masuk; $0,25 microlet atau $5 taksi',
    'Free entry; Tais pieces cost $5 to $50 USD depending on size': 'Gratis masuk; kain tais seharga $5 hingga $50 USD tergantung ukuran',
    'Ferry $5-$10 USD one way; Fast boat $25-$40 USD; Eco-lodge $30-$90/night': 'Feri $5-$10 USD sekali jalan; Speed boat $25-$40 USD; Eco-lodge $30-$90/malam',
    'Medium to high depending on boat, guide, and overnight stay': 'Sedang hingga tinggi tergantung kapal, pemandu, dan menginap',
    'Medium to high depending on boat, equipment, guide, and operator': 'Sedang hingga tinggi tergantung kapal, peralatan, pemandu, dan operator',
    'Low to medium depending on shared or private transport': 'Rendah hingga sedang tergantung transportasi bersama atau pribadi',
    'Medium to high depending on shared bus, local transfer, or private vehicle': 'Sedang hingga tinggi tergantung bus bersama, transfer lokal, atau kendaraan pribadi',
    'Medium to high depending on vehicle, guide, dive operator, and equipment': 'Sedang hingga tinggi tergantung kendaraan, pemandu, operator diving, dan peralatan',
    'Low to medium depending on transport mode': 'Rendah hingga sedang tergantung moda transportasi',
    'Low to medium depending on taxi or private vehicle': 'Rendah hingga sedang tergantung taksi atau kendaraan pribadi',
    'Medium; varies by vehicle type and whether shared or private': 'Sedang; bervariasi tergantung jenis kendaraan dan apakah bersama atau pribadi',
    'Medium depending on shared or private transport': 'Sedang tergantung transportasi bersama atau pribadi',
    'High compared with Dili trips; depends on vehicle, guide, and overnight stay': 'Tinggi dibanding perjalanan di Dili; tergantung kendaraan, pemandu, dan menginap',
    'Medium to high depending on vehicle, guide, and overnight plan': 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan menginap',
    'Medium to high depending on vehicle and local arrangements': 'Sedang hingga tinggi tergantung kendaraan dan pengaturan lokal',
    'Medium to high depending on guide and vehicle': 'Sedang hingga tinggi tergantung pemandu dan kendaraan',
    'High variance; confirm vehicle, accommodation, and boat cost locally': 'Sangat bervariasi; konfirmasi biaya kendaraan, akomodasi, dan kapal secara lokal',
    'High variance; confirm vehicle and boat costs locally': 'Sangat bervariasi; konfirmasi biaya kendaraan dan kapal secara lokal',
    'Medium to high depending on local guide and vehicle': 'Sedang hingga tinggi tergantung pemandu lokal dan kendaraan',
    'Medium to high depending on distance, 4WD, guide, boat, and overnight plan': 'Sedang hingga tinggi tergantung jarak, 4WD, pemandu, kapal, dan rencana menginap',
    'Medium to high depending on local vehicle and guide': 'Sedang hingga tinggi tergantung kendaraan lokal dan pemandu',
    'A public bus fare to Baucau is commonly reported around 5 USD, but verify at the terminal': 'Tarif bus publik ke Baucau sering dilaporkan sekitar 5 USD, tetapi verifikasi di terminal',
    'Medium to high depending on transport and whether combined with Same or south-coast travel': 'Sedang hingga tinggi tergantung transportasi dan apakah digabung dengan Same atau perjalanan pesisir selatan',
    'Medium to high; confirm current transport, documents, and schedule before travel': 'Sedang hingga tinggi; konfirmasi transportasi, dokumen, dan jadwal terbaru sebelum bepergian',
    'Medium to high; depends on private vehicle or shared transport': 'Sedang hingga tinggi; tergantung kendaraan pribadi atau transportasi bersama',
    'Medium to high depending on transport mode': 'Sedang hingga tinggi tergantung moda transportasi',
    'Medium depending on vehicle and local guide arrangements': 'Sedang tergantung kendaraan dan pengaturan pemandu lokal',
    'Medium depending on transport and whether plantation visits are arranged': 'Sedang tergantung transportasi dan apakah kunjungan kebun diatur',
    'Medium to high depending on vehicle, guide, and road conditions': 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan kondisi jalan',
    'Medium to high depending on shared/private transport and guide': 'Sedang hingga tinggi tergantung transportasi bersama/pribadi dan pemandu',
    'Low to medium; verify entry and transport costs locally': 'Rendah hingga sedang; verifikasi biaya masuk dan transportasi secara lokal',
    'Medium depending on transfer and guide arrangements': 'Sedang tergantung transfer dan pengaturan pemandu',
    'Medium to high depending on vehicle, guide, and overnight stay': 'Sedang hingga tinggi tergantung kendaraan, pemandu, dan menginap',
    'Medium to high; confirm transport, documents, and local transfer costs': 'Sedang hingga tinggi; konfirmasi transportasi, dokumen, dan biaya transfer lokal',
    'Medium to high depending on Oecusse access and local transport': 'Sedang hingga tinggi tergantung akses Oecusse dan transportasi lokal',
    'Medium to high depending on 4WD, guide, and overnight plan': 'Sedang hingga tinggi tergantung 4WD, pemandu, dan rencana menginap',
    'Low inside Dili; confirm opening hours and any entry fee locally': 'Rendah di dalam Dili; konfirmasi jam buka dan biaya masuk secara lokal',
    'Public ferry and local island costs vary; confirm schedule and fares before travel': 'Biaya feri publik dan biaya lokal pulau bervariasi; konfirmasi jadwal dan tarif sebelum berangkat',
    'Medium to high depending on 4WD, guide, and overnight stay; shared pick-up truck transport is a lower-cost option': 'Sedang hingga tinggi tergantung 4WD, pemandu, dan menginap; transportasi truk bersama adalah opsi lebih murah',
    'Low to medium for transport; accommodation/meal costs vary': 'Rendah hingga sedang untuk transportasi; biaya menginap/makan bervariasi',
    'Medium depending on local transfer or private vehicle': 'Sedang tergantung transfer lokal atau kendaraan pribadi',
    'Medium to high depending on Oecusse access and local transfer': 'Sedang hingga tinggi tergantung akses Oecusse dan transfer lokal',
    'Medium to high depending on guide, vehicle, and Oecusse access': 'Sedang hingga tinggi tergantung pemandu, kendaraan, dan akses Oecusse',
  },
  tet: {
    'Free entry': 'Tama gratis',
    'Free': 'Gratis',
    'Free entry; gold coin donation optional': 'Tama gratis; donasaun livre',
    '$1 USD (Adults)': '$1 USD (M\'boot)',
    '$1 USD entry fee': 'Suku tama $1 USD',
    'Morning (06:00-08:30) or Sunset (16:30-18:30)': 'Dader (06:00-08:30) ka Loraik (16:30-18:30)',
    'Morning or late afternoon': 'Dader ka loraik',
    'Morning, late afternoon, or sunset': 'Dader, loraik ka matan-loro tun',
    'Late afternoon for sunset & grilled fish': 'Loraik ba matan-loro tun & ikan sonu',
    'Daytime (09:00 - 17:00)': 'Uran loron (09:00 - 17:00)',
    'Daytime': 'Uran loron',
    'Tuesday to Saturday: 09:00 - 16:30 (Closed Sun/Mon)': 'Tersa to Sábadu: 09:00 - 16:30 (Taka Dom/Seg)',
    'Daily 07:00 - 18:00': 'Loron-loron 07:00 - 18:00',
    'Open daily 24 hours (best 15:00 - 20:00)': 'Loke loron-loron 24 oras (di\'ak 15:00 - 20:00)',
    'Open daily 24 hours (best in daylight: 06:00 - 18:30)': 'Loke loron-loron 24 oras (di\'ak naroman: 06:00 - 18:30)',
    'May to November (Dry season & calm sea)': 'Maiu to Novembru (Bailoron & tasi hakmatek)',
    'Medium to high depending on shared or private transport': 'Klaran to aas tuir transporte hamutuk ka privadu',
    'Medium depending on vehicle and local arrangements': 'Klaran tuir karreta no arranju lokal',
    'Low inside Dili': 'Baratu iha Dili laran',
    'Low inside Dili ($0.25 microlet; $2-$5 coconut & grilled fish)': 'Baratu iha Dili ($0.25 microlet; $2-$5 nuu & ikan sonu)',
    'Morning or early afternoon': 'Dader ka meiudia',
    'Dry season; start early with a local guide': 'Bailoron; hahu sedu ho guia lokal',
    'Dry season; check sea condition and operator guidance': 'Bailoron; verifika kondisaun tasi no orientasaun operador',
    'Dry season, morning or late afternoon': 'Bailoron, dader ka loraik',
    'Dry season; morning or late afternoon': 'Bailoron; dader ka loraik',
    'Dry season and calm sea conditions': 'Bailoron no kondisaun tasi hakmatek',
    'Dry season; check sea conditions': 'Bailoron; verifika kondisaun tasi',
    'Dry season; morning or sunset': 'Bailoron; dader ka loro-monu',
    'Daytime; combine with Liquica west-coast stops': 'Uran loron; kombina ho parada kosta-sudueste Liquica',
    'Morning or late afternoon; dry season visibility is easier': 'Dader ka loraik; haree diak liu iha bailoron',
    'Morning or afternoon': 'Dader ka loraik',
    'May to November; morning departure from Dili': 'Maiu to Novembru; sai dader husi Dili',
    'Dry season and daytime travel': 'Bailoron no viajen iha loron',
    'May to November; start hike before sunrise with local guide': 'Maiu to Novembru; hahu haleu-monte molok loro-sa\'e ho guia lokal',
    'Dry season; start early with local guide': 'Bailoron; hahu sedu ho guia lokal',
    'Dry season and clear weather': 'Bailoron no tempu-diak',
    'Dry season; local guide recommended': 'Bailoron; rekomenda uza guia lokal',
    'Dry season; multi-day trip recommended': 'Bailoron; rekomenda viajen loron balun',
    'Dry season with local guide': 'Bailoron ho guia lokal',
    'Dry season access; wet season changes water levels': 'Asesu iha bailoron; udan-tempu troka nivel bee',
    'Dry season; plan with local guide and accommodation': 'Bailoron; planeia ho guia lokal no fatin hela',
    'Dry season; go with local guide': 'Bailoron; bá ho guia lokal',
    'May to November': 'Maiu to Novembru',
    'Dry season; daytime travel': 'Bailoron; viajen iha loron',
    'Dry season; plan transport carefully': 'Bailoron; planeia transporte ho kuidadu',
    'Dry season': 'Bailoron',
    'Daytime; combine with Liquica coast': 'Uran loron; kombina ho kosta Liquica',
    'Daytime; combine with Maubara Fort': 'Uran loron; kombina ho Forte Maubara',
    'Dry season; daytime or sunset': 'Bailoron; uran loron ka loro-monu',
    'Dry season or clear weather': 'Bailoron ka tempu-diak',
    'Wet season or shortly after rain; confirm road and trail conditions': 'Udan-tempu ka kedas hafoin udan; konfirma kondisaun estrada no dalan',
    'Coffee harvest season or dry season road touring': 'Tempu koleta kafé ka viajen estrada iha bailoron',
    'Dry season or coffee season': 'Bailoron ka tempu kafé',
    'Wet season for stronger flow; confirm access and road conditions': 'Udan-tempu ba bee-fluxu forte liu; konfirma asesu no kondisaun estrada',
    'Dry season; daytime hiking with local guidance': 'Bailoron; haleu-monte iha loron ho orientasaun lokal',
    'Daytime; avoid Monday and Thursday when the pool is routinely drained for maintenance': 'Uran loron; evita Segunda no Kinta tanba pisina normalmente hamos ba manutensaun',
    'Dry season; avoid difficult wet-season roads': 'Bailoron; evita estrada difisil iha udan-tempu',
    'Sunday morning market; dry season for road travel': 'Merkadu Domingu dader; bailoron ba viajen estrada',
    'Daytime; confirm local access and religious-event timing': 'Uran loron; konfirma asesu lokal no tempu eventu relijiozu',
    'Daytime; dry season for easier travel': 'Uran loron; bailoron ba viajen fasil liu',
    'Dry season; whale migration season for wildlife watching': 'Bailoron; tempu migrasaun baleia ba haree animal-tasi',
    'Dry season; guided daytime visit': 'Bailoron; vizita loron ho guia',
    'Dry season; guided day visits': 'Bailoron; vizita loron-loron ho guia',
    'Daytime; check opening hours locally': 'Uran loron; verifika oras loke lokalmente',
    'Late afternoon or sunset': 'Loraik ka loro-monu',
    'Ferry arrival days; daytime': 'Loron-loron ferry to\'o; uran loron',
    'Dry season; start early for sunrise hikes': 'Bailoron; hahu sedu ba haleu-monte haree loro-sa\'e',
    'Daytime or overnight stay': 'Uran loron ka kalan iha ne\'ebá',
    'Dry season; October-November for peak pygmy blue whale migration viewing': 'Bailoron; Outubru-Novembru ba tempu boot migrasaun baleia-aiazul ki\'ik',
    'Daytime; dry season': 'Uran loron; bailoron',
    'Dry season; guided hiking': 'Bailoron; haleu-monte ho guia',
    'Free island entry; eco-tour fee $2-$5': 'Tama ilha gratis; kustu eco-tour $2-$5',
    'Daily 08:00 - 18:00': 'Loron-loron 08:00 - 18:00',
    'Ferries depart early morning from Dili Port (Thurs/Sat/Sun)': 'Ferry sai dader husi Portu Dili (Kin/Sab/Dom)',
    'Free entry; $0.25 microlet or $5 taxi': 'Tama gratis; $0.25 microlet ka $5 taxi',
    'Free entry; Tais pieces cost $5 to $50 USD depending on size': 'Tama gratis; tais folin $5 to $50 USD tuir sukat',
    'Ferry $5-$10 USD one way; Fast boat $25-$40 USD; Eco-lodge $30-$90/night': 'Ferry $5-$10 USD dalan ida; Boat lalais $25-$40 USD; Eco-lodge $30-$90/kalan',
    'Medium to high depending on boat, guide, and overnight stay': 'Klaran to aas tuir barka, guia no kalan iha ne\'ebá',
    'Medium to high depending on boat, equipment, guide, and operator': 'Klaran to aas tuir barka, ekipamentu, guia no operador',
    'Low to medium depending on shared or private transport': 'Ki\'ik to klaran tuir transporte hamutuk ka privadu',
    'Medium to high depending on shared bus, local transfer, or private vehicle': 'Klaran to aas tuir bus hamutuk, transfer lokal ka karreta privadu',
    'Medium to high depending on vehicle, guide, dive operator, and equipment': 'Klaran to aas tuir karreta, guia, operador merkulu no ekipamentu',
    'Low to medium depending on transport mode': 'Ki\'ik to klaran tuir modu transporte',
    'Low to medium depending on taxi or private vehicle': 'Ki\'ik to klaran tuir taxi ka karreta privadu',
    'Medium; varies by vehicle type and whether shared or private': 'Klaran; muda tuir tipu karreta no se hamutuk ka privadu',
    'Medium depending on shared or private transport': 'Klaran tuir transporte hamutuk ka privadu',
    'High compared with Dili trips; depends on vehicle, guide, and overnight stay': 'Aas kompara ho viajen iha Dili; tuir karreta, guia no kalan iha ne\'ebá',
    'Medium to high depending on vehicle, guide, and overnight plan': 'Klaran to aas tuir karreta, guia no planu kalan',
    'Medium to high depending on vehicle and local arrangements': 'Klaran to aas tuir karreta no arranju lokal',
    'Medium to high depending on guide and vehicle': 'Klaran to aas tuir guia no karreta',
    'High variance; confirm vehicle, accommodation, and boat cost locally': 'Muda barak; konfirma kustu karreta, fatin hela no barka lokalmente',
    'High variance; confirm vehicle and boat costs locally': 'Muda barak; konfirma kustu karreta no barka lokalmente',
    'Medium to high depending on local guide and vehicle': 'Klaran to aas tuir guia lokal no karreta',
    'Medium to high depending on distance, 4WD, guide, boat, and overnight plan': 'Klaran to aas tuir distansia, 4WD, guia, barka no planu kalan',
    'Medium to high depending on local vehicle and guide': 'Klaran to aas tuir karreta lokal no guia',
    'A public bus fare to Baucau is commonly reported around 5 USD, but verify at the terminal': 'Tarifa bus publiku ba Baucau normalmente rihun besik 5 USD, maibe konfirma iha terminal',
    'Medium to high depending on transport and whether combined with Same or south-coast travel': 'Klaran to aas tuir transporte no se kombina ho Same ka viajen kosta-sul',
    'Medium to high; confirm current transport, documents, and schedule before travel': 'Klaran to aas; konfirma transporte, dokumentu no horariu atuál antes de viajen',
    'Medium to high; depends on private vehicle or shared transport': 'Klaran to aas; tuir karreta privadu ka transporte hamutuk',
    'Medium to high depending on transport mode': 'Klaran to aas tuir modu transporte',
    'Medium depending on vehicle and local guide arrangements': 'Klaran tuir karreta no arranju guia lokal',
    'Medium depending on transport and whether plantation visits are arranged': 'Klaran tuir transporte no se vizita plantasaun arranjadu',
    'Medium to high depending on vehicle, guide, and road conditions': 'Klaran to aas tuir karreta, guia no kondisaun estrada',
    'Medium to high depending on shared/private transport and guide': 'Klaran to aas tuir transporte hamutuk/privadu no guia',
    'Low to medium; verify entry and transport costs locally': 'Ki\'ik to klaran; konfirma kustu tama no transporte lokalmente',
    'Medium depending on transfer and guide arrangements': 'Klaran tuir transfer no arranju guia',
    'Medium to high depending on vehicle, guide, and overnight stay': 'Klaran to aas tuir karreta, guia no kalan iha ne\'ebá',
    'Medium to high; confirm transport, documents, and local transfer costs': 'Klaran to aas; konfirma transporte, dokumentu no kustu transfer lokal',
    'Medium to high depending on Oecusse access and local transport': 'Klaran to aas tuir asesu Oekusi no transporte lokal',
    'Medium to high depending on 4WD, guide, and overnight plan': 'Klaran to aas tuir 4WD, guia no planu kalan',
    'Low inside Dili; confirm opening hours and any entry fee locally': 'Ki\'ik iha Dili laran; konfirma oras loke no kustu tama lokalmente',
    'Public ferry and local island costs vary; confirm schedule and fares before travel': 'Kustu ferry publiku no kustu lokal ilha muda; konfirma horariu no tarifa antes de viajen',
    'Medium to high depending on 4WD, guide, and overnight stay; shared pick-up truck transport is a lower-cost option': 'Klaran to aas tuir 4WD, guia no kalan iha ne\'ebá; transporte truck hamutuk mak opsaun folin ki\'ik liu',
    'Low to medium for transport; accommodation/meal costs vary': 'Ki\'ik to klaran ba transporte; kustu fatin hela/hahan muda',
    'Medium depending on local transfer or private vehicle': 'Klaran tuir transfer lokal ka karreta privadu',
    'Medium to high depending on Oecusse access and local transfer': 'Klaran to aas tuir asesu Oekusi no transfer lokal',
    'Medium to high depending on guide, vehicle, and Oecusse access': 'Klaran to aas tuir guia, karreta no asesu Oekusi',
  },
  pt: {
    'Free entry': 'Entrada gratuita',
    'Free': 'Gratuito',
    'Free entry; gold coin donation optional': 'Entrada gratuita; doação opcional',
    '$1 USD (Adults)': '$1 USD (Adultos)',
    '$1 USD entry fee': 'Taxa de entrada $1 USD',
    'Morning (06:00-08:30) or Sunset (16:30-18:30)': 'Manhã (06:00-08:30) ou Pôr do sol (16:30-18:30)',
    'Morning or late afternoon': 'Manhã ou final da tarde',
    'Morning, late afternoon, or sunset': 'Manhã, final da tarde ou pôr do sol',
    'Late afternoon for sunset & grilled fish': 'Final da tarde para pôr do sol & peixe assado',
    'Daytime (09:00 - 17:00)': 'Durante o dia (09:00 - 17:00)',
    'Daytime': 'Durante o dia',
    'Tuesday to Saturday: 09:00 - 16:30 (Closed Sun/Mon)': 'Terça a Sábado: 09:00 - 16:30 (Fechado Dom/Seg)',
    'Daily 07:00 - 18:00': 'Diariamente 07:00 - 18:00',
    'Open daily 24 hours (best 15:00 - 20:00)': 'Aberto 24h diariamente (melhor 15:00 - 20:00)',
    'Open daily 24 hours (best in daylight: 06:00 - 18:30)': 'Aberto 24h diariamente (melhor de dia: 06:00 - 18:30)',
    'May to November (Dry season & calm sea)': 'Maio a Novembro (Época seca & mar calmo)',
    'Medium to high depending on shared or private transport': 'Médio a alto dependendo de transporte partilhado ou privado',
    'Medium depending on vehicle and local arrangements': 'Médio dependendo de veículo e arranjos locais',
    'Low inside Dili': 'Baixo dentro de Díli',
    'Low inside Dili ($0.25 microlet; $2-$5 coconut & grilled fish)': 'Baixo em Díli ($0.25 microlet; $2-$5 coco & peixe assado)',
    'Morning or early afternoon': 'Manhã ou início da tarde',
    'Dry season; start early with a local guide': 'Época seca; comece cedo com um guia local',
    'Dry season; check sea condition and operator guidance': 'Época seca; verifique as condições do mar e a orientação do operador',
    'Dry season, morning or late afternoon': 'Época seca, manhã ou final da tarde',
    'Dry season; morning or late afternoon': 'Época seca; manhã ou final da tarde',
    'Dry season and calm sea conditions': 'Época seca e mar calmo',
    'Dry season; check sea conditions': 'Época seca; verifique as condições do mar',
    'Dry season; morning or sunset': 'Época seca; manhã ou pôr do sol',
    'Daytime; combine with Liquica west-coast stops': 'Durante o dia; combine com paragens da costa oeste de Liquiçá',
    'Morning or late afternoon; dry season visibility is easier': 'Manhã ou final da tarde; a visibilidade é melhor na época seca',
    'Morning or afternoon': 'Manhã ou tarde',
    'May to November; morning departure from Dili': 'Maio a novembro; partida de manhã a partir de Díli',
    'Dry season and daytime travel': 'Época seca e viagem durante o dia',
    'May to November; start hike before sunrise with local guide': 'Maio a novembro; comece a caminhada antes do nascer do sol com guia local',
    'Dry season; start early with local guide': 'Época seca; comece cedo com guia local',
    'Dry season and clear weather': 'Época seca e tempo limpo',
    'Dry season; local guide recommended': 'Época seca; recomenda-se guia local',
    'Dry season; multi-day trip recommended': 'Época seca; recomenda-se viagem de vários dias',
    'Dry season with local guide': 'Época seca com guia local',
    'Dry season access; wet season changes water levels': 'Acesso na época seca; a época das chuvas altera o nível da água',
    'Dry season; plan with local guide and accommodation': 'Época seca; planeie com guia local e alojamento',
    'Dry season; go with local guide': 'Época seca; vá com guia local',
    'May to November': 'Maio a novembro',
    'Dry season; daytime travel': 'Época seca; viagem durante o dia',
    'Dry season; plan transport carefully': 'Época seca; planeie o transporte com cuidado',
    'Dry season': 'Época seca',
    'Daytime; combine with Liquica coast': 'Durante o dia; combine com a costa de Liquiçá',
    'Daytime; combine with Maubara Fort': 'Durante o dia; combine com o Forte de Maubara',
    'Dry season; daytime or sunset': 'Época seca; durante o dia ou ao pôr do sol',
    'Dry season or clear weather': 'Época seca ou tempo limpo',
    'Wet season or shortly after rain; confirm road and trail conditions': 'Época das chuvas ou pouco depois da chuva; confirme as condições da estrada e do trilho',
    'Coffee harvest season or dry season road touring': 'Época da colheita do café ou passeio de estrada na época seca',
    'Dry season or coffee season': 'Época seca ou época do café',
    'Wet season for stronger flow; confirm access and road conditions': 'Época das chuvas para um caudal mais forte; confirme o acesso e as condições da estrada',
    'Dry season; daytime hiking with local guidance': 'Época seca; caminhada durante o dia com orientação local',
    'Daytime; avoid Monday and Thursday when the pool is routinely drained for maintenance': 'Durante o dia; evite segunda e quinta-feira, quando a piscina é normalmente esvaziada para manutenção',
    'Dry season; avoid difficult wet-season roads': 'Época seca; evite estradas difíceis da época das chuvas',
    'Sunday morning market; dry season for road travel': 'Mercado de domingo de manhã; época seca para viagem por estrada',
    'Daytime; confirm local access and religious-event timing': 'Durante o dia; confirme o acesso local e o horário de eventos religiosos',
    'Daytime; dry season for easier travel': 'Durante o dia; época seca para viagem mais fácil',
    'Dry season; whale migration season for wildlife watching': 'Época seca; época de migração de baleias para observação de vida selvagem',
    'Dry season; guided daytime visit': 'Época seca; visita diurna guiada',
    'Dry season; guided day visits': 'Época seca; visitas diurnas guiadas',
    'Daytime; check opening hours locally': 'Durante o dia; confirme localmente o horário de funcionamento',
    'Late afternoon or sunset': 'Final da tarde ou pôr do sol',
    'Ferry arrival days; daytime': 'Dias de chegada do ferry; durante o dia',
    'Dry season; start early for sunrise hikes': 'Época seca; comece cedo para caminhadas ao nascer do sol',
    'Daytime or overnight stay': 'Durante o dia ou pernoita',
    'Dry season; October-November for peak pygmy blue whale migration viewing': 'Época seca; outubro-novembro para o pico de observação da migração da baleia-azul-pigmeia',
    'Daytime; dry season': 'Durante o dia; época seca',
    'Dry season; guided hiking': 'Época seca; caminhada guiada',
    'Free island entry; eco-tour fee $2-$5': 'Entrada na ilha gratuita; taxa de eco-tour $2-$5',
    'Daily 08:00 - 18:00': 'Diariamente 08:00 - 18:00',
    'Ferries depart early morning from Dili Port (Thurs/Sat/Sun)': 'Os ferries partem de manhã cedo do Porto de Díli (Qui/Sáb/Dom)',
    'Free entry; $0.25 microlet or $5 taxi': 'Entrada gratuita; $0,25 microlet ou $5 táxi',
    'Free entry; Tais pieces cost $5 to $50 USD depending on size': 'Entrada gratuita; peças de tais custam $5 a $50 USD consoante o tamanho',
    'Ferry $5-$10 USD one way; Fast boat $25-$40 USD; Eco-lodge $30-$90/night': 'Ferry $5-$10 USD por trajeto; Lancha rápida $25-$40 USD; Eco-lodge $30-$90/noite',
    'Medium to high depending on boat, guide, and overnight stay': 'Médio a alto dependendo de barco, guia e pernoita',
    'Medium to high depending on boat, equipment, guide, and operator': 'Médio a alto dependendo de barco, equipamento, guia e operador',
    'Low to medium depending on shared or private transport': 'Baixo a médio dependendo de transporte partilhado ou privado',
    'Medium to high depending on shared bus, local transfer, or private vehicle': 'Médio a alto dependendo de autocarro partilhado, transferência local ou veículo privado',
    'Medium to high depending on vehicle, guide, dive operator, and equipment': 'Médio a alto dependendo de veículo, guia, operador de mergulho e equipamento',
    'Low to medium depending on transport mode': 'Baixo a médio dependendo do modo de transporte',
    'Low to medium depending on taxi or private vehicle': 'Baixo a médio dependendo de táxi ou veículo privado',
    'Medium; varies by vehicle type and whether shared or private': 'Médio; varia consoante o tipo de veículo e se é partilhado ou privado',
    'Medium depending on shared or private transport': 'Médio dependendo de transporte partilhado ou privado',
    'High compared with Dili trips; depends on vehicle, guide, and overnight stay': 'Alto em comparação com viagens em Díli; depende de veículo, guia e pernoita',
    'Medium to high depending on vehicle, guide, and overnight plan': 'Médio a alto dependendo de veículo, guia e plano de pernoita',
    'Medium to high depending on vehicle and local arrangements': 'Médio a alto dependendo de veículo e arranjos locais',
    'Medium to high depending on guide and vehicle': 'Médio a alto dependendo de guia e veículo',
    'High variance; confirm vehicle, accommodation, and boat cost locally': 'Muito variável; confirme localmente o custo de veículo, alojamento e barco',
    'High variance; confirm vehicle and boat costs locally': 'Muito variável; confirme localmente os custos de veículo e barco',
    'Medium to high depending on local guide and vehicle': 'Médio a alto dependendo de guia local e veículo',
    'Medium to high depending on distance, 4WD, guide, boat, and overnight plan': 'Médio a alto dependendo de distância, 4x4, guia, barco e pernoita',
    'Medium to high depending on local vehicle and guide': 'Médio a alto dependendo de veículo local e guia',
    'A public bus fare to Baucau is commonly reported around 5 USD, but verify at the terminal': 'A tarifa de autocarro público para Baucau é frequentemente reportada em cerca de 5 USD, mas confirme no terminal',
    'Medium to high depending on transport and whether combined with Same or south-coast travel': 'Médio a alto dependendo do transporte e se combinado com Same ou costa sul',
    'Medium to high; confirm current transport, documents, and schedule before travel': 'Médio a alto; confirme transporte, documentos e horário atuais antes de viajar',
    'Medium to high; depends on private vehicle or shared transport': 'Médio a alto; depende de veículo privado ou transporte partilhado',
    'Medium to high depending on transport mode': 'Médio a alto dependendo do modo de transporte',
    'Medium depending on vehicle and local guide arrangements': 'Médio dependendo de veículo e arranjos de guia local',
    'Medium depending on transport and whether plantation visits are arranged': 'Médio dependendo do transporte e de visitas a plantações',
    'Medium to high depending on vehicle, guide, and road conditions': 'Médio a alto dependendo de veículo, guia e condições da estrada',
    'Medium to high depending on shared/private transport and guide': 'Médio a alto dependendo de transporte partilhado/privado e guia',
    'Low to medium; verify entry and transport costs locally': 'Baixo a médio; confirme localmente os custos de entrada e transporte',
    'Medium depending on transfer and guide arrangements': 'Médio dependendo de transferência e arranjos de guia',
    'Medium to high depending on vehicle, guide, and overnight stay': 'Médio a alto dependendo de veículo, guia e pernoita',
    'Medium to high; confirm transport, documents, and local transfer costs': 'Médio a alto; confirme transporte, documentos e custos de transferência local',
    'Medium to high depending on Oecusse access and local transport': 'Médio a alto dependendo do acesso a Oecusse e transporte local',
    'Medium to high depending on 4WD, guide, and overnight plan': 'Médio a alto dependendo de 4x4, guia e plano de pernoita',
    'Low inside Dili; confirm opening hours and any entry fee locally': 'Baixo dentro de Díli; confirme localmente o horário e a entrada',
    'Public ferry and local island costs vary; confirm schedule and fares before travel': 'Ferry público e custos locais variam; confirme horários e tarifas antes de viajar',
    'Medium to high depending on 4WD, guide, and overnight stay; shared pick-up truck transport is a lower-cost option': 'Médio a alto dependendo de 4x4, guia e pernoita; a carrinha partilhada é uma opção mais económica',
    'Low to medium for transport; accommodation/meal costs vary': 'Baixo a médio para transporte; custos de alojamento/refeições variam',
    'Medium depending on local transfer or private vehicle': 'Médio dependendo de transferência local ou veículo privado',
    'Medium to high depending on Oecusse access and local transfer': 'Médio a alto dependendo do acesso a Oecusse e transferência local',
    'Medium to high depending on guide, vehicle, and Oecusse access': 'Médio a alto dependendo de guia, veículo e acesso a Oecusse',
  },
};

export function localizeDestinations(destinations, language) {
  return destinations.map((destination) => {
    if (language === 'en') return destination;

    const exact = {
      ...destinationDetailTranslations[language]?.[destination.id],
      ...destinationContent[destination.id]?.[language],
    };
    const common = commonTranslations[language] || {};
    const defaultDiff = destinationContent.default[language]?.difficulty?.[destination.difficulty] || destination.difficulty;
    const category = exact.category || categoryTranslations[language]?.[destination.category] || destination.category;
    const difficulty = exact.difficulty || defaultDiff;

    return {
      ...destination,
      category,
      difficulty,
      summary: exact.summary || destination.summary,
      description: exact.description || destination.description,
      transportNote: exact.transportNote || destination.transportNote,
      estimatedCost: exact.estimatedCost || common[destination.estimatedCost] || destination.estimatedCost,
      entryFee: exact.entryFee || common[destination.entryFee] || destination.entryFee,
      bestTime: exact.bestTime || common[destination.bestTime] || destination.bestTime,
      openingHours: exact.openingHours || common[destination.openingHours] || destination.openingHours,
      etiquette: exact.etiquette || destination.etiquette,
      safetyAlert: exact.safetyAlert || destination.safetyAlert,
      facilities: exact.facilities || destination.facilities,
    };
  });
}

export function localizeRoutes(routes, language) {
  if (language === 'en') return routes;
  const labels = routeTranslations[language] || {};

  return routes.map((route) => ({
    ...route,
    name: translateRouteName(route.name, language),
    mode: labels[route.mode] || route.mode,
    fare: labels[route.fare] || route.fare,
    schedule: labels[route.schedule] || route.schedule,
    status: labels[route.status] || route.status,
    notes: translateRouteNote(route.notes, language),
    via: route.via?.map((place) => labels[place] || place),
  }));
}

export function localizeTerminals(terminals, language) {
  if (language === 'en') return terminals;

  return terminals.map((terminal) => ({
    ...terminal,
    ...(terminalTranslations[terminal.id]?.[language] || {}),
  }));
}

function translateRouteName(name, language) {
  const colors = {
    id: { Red: 'Merah', 'Dark Green': 'Hijau Tua', Green: 'Hijau', Blue: 'Biru', 'Dark Blue': 'Biru Tua', 'Bright Blue': 'Biru Cerah', White: 'Putih', 'Dark Pink': 'Pink Tua', 'Light Pink': 'Pink Muda', Pink: 'Pink', 'Yellow Green': 'Hijau Kekuningan', Yellow: 'Kuning', Brown: 'Cokelat', Orange: 'Oranye', Grey: 'Abu-abu', Purple: 'Ungu', Black: 'Hitam' },
    pt: { Red: 'Vermelho', 'Dark Green': 'Verde Escuro', Green: 'Verde', Blue: 'Azul', 'Dark Blue': 'Azul Escuro', 'Bright Blue': 'Azul Vivo', White: 'Branco', 'Dark Pink': 'Rosa Escuro', 'Light Pink': 'Rosa Claro', Pink: 'Rosa', 'Yellow Green': 'Verde Amarelado', Yellow: 'Amarelo', Brown: 'Castanho', Orange: 'Laranja', Grey: 'Cinzento', Purple: 'Roxo', Black: 'Preto' },
    tet: { Red: 'Mean', 'Dark Green': 'Modok Nakukun', Green: 'Modok', Blue: 'Azul', 'Light Pink': 'Rosa Naroman', Pink: 'Rosa', 'Yellow Green': 'Modok-Kinur', Yellow: 'Kinur', Brown: 'Kafé', Orange: 'Laranja', Grey: 'Sinza', Purple: 'Roxu', Black: 'Metan' },
  };

  const label = routeTranslations[language]?.[name];
  if (label) return label;

  // Longest match first, so "Dark Blue" is not half-translated as "Dark" + "Blue".
  const [from, to] =
    Object.entries(colors[language] || {})
      .sort(([a], [b]) => b.length - a.length)
      .find(([color]) => String(name || '').endsWith(` ${color}`)) || [];
  return from ? name.slice(0, -from.length) + to : name;
}

function translateRouteNote(note, language) {
  const labels = routeTranslations[language] || {};
  if (!note) return note;
  if (note.startsWith('Microlets have regular numbered routes')) return labels.microletNote;

  const match = note.match(/Master Plan lists ([\d.]+) km and about ([\d.]+) hours?\./);
  if (note.startsWith('Regional bus route summary') && match) {
    const base = labels.regionalNote;
    const distance = labels.masterPlan.replace('{km}', match[1]).replace('{hours}', match[2].replace('.', ','));
    const extra = note.includes('Jaco Island still needs onward') ? ` ${labels.jacoExtra}` : '';
    return `${base} ${distance}${extra}`;
  }

  return labels[note] || note;
}
