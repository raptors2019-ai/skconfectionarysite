#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

// Image URLs organized by category
const imageData = {
  logo: [
    {
      url: 'https://static.wixstatic.com/media/b48433_73854effe16a48c4881c4d16ba622363~mv2.png/v1/fill/w_400,h_324,al_c,q_100,usm_0.66_1.00_0.01/c1.png',
      filename: 'logo.png'
    }
  ],
  home: [
    {
      url: 'https://static.wixstatic.com/media/b48433_45caf930b8df48e0858ba217b0048d77~mv2.jpg/v1/fill/w_1200,h_1088,al_c,q_90/hero.jpg',
      filename: 'hero.jpg'
    },
    {
      url: 'https://static.wixstatic.com/media/b48433_fb38dc525f6943e593bb40091a2f835e~mv2.jpg/v1/fill/w_600,h_546,al_c,q_90/shop-cakes.jpg',
      filename: 'shop-cakes.jpg'
    },
    {
      url: 'https://static.wixstatic.com/media/b48433_3713a777fb72464780df80c646760493~mv2.jpg/v1/fill/w_600,h_548,al_c,q_90/wedding-cakes-preview.jpg',
      filename: 'wedding-cakes-preview.jpg'
    },
    {
      url: 'https://static.wixstatic.com/media/b48433_c2259872816c41c8ac908c30f071d237~mv2.jpg/v1/fill/w_600,h_546,al_c,q_90/custom-cakes-preview.jpg',
      filename: 'custom-cakes-preview.jpg'
    },
    {
      url: 'https://static.wixstatic.com/media/b48433_b7aaf96f117249579e5b0e9017dc33bc~mv2.jpg/v1/fill/w_600,h_546,al_c,q_90/desserts-preview.jpg',
      filename: 'desserts-preview.jpg'
    },
    {
      url: 'https://static.wixstatic.com/media/b48433_1407328152454824b841cdd94517c859~mv2.jpg/v1/fill/w_800,h_750,al_c,q_90/about-us.jpg',
      filename: 'about-us.jpg'
    }
  ],
  'wedding-cakes': [
    { url: 'https://static.wixstatic.com/media/b48433_bea6eab626384705847e03f9f28cacd0~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-01.jpg', filename: 'wedding-01.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_c44dcab04ff34475b67f21846315070f~mv2.png/v1/fill/w_600,h_823,q_90/wedding-02.png', filename: 'wedding-02.png' },
    { url: 'https://static.wixstatic.com/media/b48433_d0ad94f0251f414ab34b3894ed9f8a6f~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-03.jpg', filename: 'wedding-03.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_f4f4cdabdf2b4dffbedd6cdeaa9b4252~mv2.jpeg/v1/fill/w_600,h_901,q_90/wedding-04.jpeg', filename: 'wedding-04.jpeg' },
    { url: 'https://static.wixstatic.com/media/b48433_03786cca49074a44a6c2bba41b5963dc~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-05.jpg', filename: 'wedding-05.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_90edc83a4e644dfc91eb1f1a49ab2d3d~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-06.jpg', filename: 'wedding-06.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_ea6d6868d9ad43fa967145609152a3fb~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-07.jpg', filename: 'wedding-07.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_a387387181a84acc9bb3cfd00fd70be9~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-08.jpg', filename: 'wedding-08.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_84ed5ed4869244ffa5af1e4c2c59ccb1~mv2.jpg/v1/fill/w_600,h_795,q_90/wedding-09.jpg', filename: 'wedding-09.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_b712792bbb9643669a53e775de5e8466~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-10.jpg', filename: 'wedding-10.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_9e65dfef5ee1414588c7b6c80a36d9d0~mv2.jpg/v1/fill/w_600,h_827,q_90/wedding-11.jpg', filename: 'wedding-11.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_09fc151ccab044fdba4423e2eb023c48~mv2.jpg/v1/fill/w_600,h_902,q_90/wedding-12.jpg', filename: 'wedding-12.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1ffd317f99ea4a47b31d765f03f17c3b~mv2.jpg/v1/fill/w_600,h_899,q_90/wedding-13.jpg', filename: 'wedding-13.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_cc1abced3c354ef08a7a364a81eba381~mv2.jpeg/v1/fill/w_600,h_810,q_90/wedding-14.jpeg', filename: 'wedding-14.jpeg' },
    { url: 'https://static.wixstatic.com/media/b48433_0d6bb614cfa84fc7b6feb38592f7f368~mv2.jpg/v1/fill/w_600,h_902,q_90/wedding-15.jpg', filename: 'wedding-15.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_4c47c14431d447728dacf3c0a5479a4a~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-16.jpg', filename: 'wedding-16.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_4ce3b6791370457798525c90f3e7f4db~mv2.jpg/v1/fill/w_600,h_750,q_90/wedding-17.jpg', filename: 'wedding-17.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_00fbe28292374630a0ebd9d5dfbecad0~mv2.jpg/v1/fill/w_600,h_901,q_90/wedding-18.jpg', filename: 'wedding-18.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_717ff1a785a44f7f9b9c4ee3c31be0bc~mv2.jpg/v1/fill/w_600,h_905,q_90/wedding-19.jpg', filename: 'wedding-19.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d9870644d2694a8e8cf105c15520b503~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-20.jpg', filename: 'wedding-20.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_970ed9ae156440b9b67a8cf2e1076f07~mv2.jpg/v1/fill/w_600,h_798,q_90/wedding-21.jpg', filename: 'wedding-21.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_24ca467bcb104495bcb380f4f25303ee~mv2.jpg/v1/fill/w_600,h_789,q_90/wedding-22.jpg', filename: 'wedding-22.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_7583148643e946f39b06748e53737e3e~mv2.jpg/v1/fill/w_600,h_828,q_90/wedding-23.jpg', filename: 'wedding-23.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d353274025144a95bcc6654fa5d95fd4~mv2.jpg/v1/fill/w_600,h_749,q_90/wedding-24.jpg', filename: 'wedding-24.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_cc7160e20f3a4645b43bb2099561034b~mv2.jpg/v1/fill/w_600,h_901,q_90/wedding-25.jpg', filename: 'wedding-25.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_6809caea74db459bb113c3f91a8febe7~mv2.jpg/v1/fill/w_600,h_1067,q_90/wedding-26.jpg', filename: 'wedding-26.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_b2f5f52e8be44e669aa3ec38a0b60d06~mv2.jpg/v1/fill/w_600,h_1067,q_90/wedding-27.jpg', filename: 'wedding-27.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_b5e30f594a8e4c98bbf86437d2ecd056~mv2.jpg/v1/fill/w_600,h_700,q_90/wedding-28.jpg', filename: 'wedding-28.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_e38b15b3d7ef47909435ed880af5921b~mv2.jpg/v1/fill/w_600,h_765,q_90/wedding-29.jpg', filename: 'wedding-29.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_e2d9a92b679442b087d0b0857fec3522~mv2.jpg/v1/fill/w_600,h_784,q_90/wedding-30.jpg', filename: 'wedding-30.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_6f921c70be1643d0b62efd4cca579a47~mv2.jpg/v1/fill/w_600,h_873,q_90/wedding-31.jpg', filename: 'wedding-31.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_3d41cc46ef7b493f960ecbe63f29db82~mv2.jpg/v1/fill/w_600,h_910,q_90/wedding-32.jpg', filename: 'wedding-32.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_9928a8927c7d431eaece2434c63e6cd5~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-33.jpg', filename: 'wedding-33.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_7513a8e52174438e8e5c57a9f53b5ec0~mv2.jpg/v1/fill/w_600,h_1067,q_90/wedding-34.jpg', filename: 'wedding-34.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d8fea774615c49948049ebef522ef202~mv2.jpg/v1/fill/w_600,h_784,q_90/wedding-35.jpg', filename: 'wedding-35.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_18091307614644f98467a91e0ec59407~mv2.jpg/v1/fill/w_600,h_851,q_90/wedding-36.jpg', filename: 'wedding-36.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_dd7d8d228daf44aa9e7e2762e5cfd23a~mv2.jpeg/v1/fill/w_600,h_875,q_90/wedding-37.jpeg', filename: 'wedding-37.jpeg' },
    { url: 'https://static.wixstatic.com/media/b48433_8185e823b5734b29bd78d73acd0a5a1d~mv2.jpg/v1/fill/w_600,h_899,q_90/wedding-38.jpg', filename: 'wedding-38.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_02839c2a75444fe98b08315a0c2e9a5c~mv2.jpeg/v1/fill/w_600,h_749,q_90/wedding-39.jpeg', filename: 'wedding-39.jpeg' },
    { url: 'https://static.wixstatic.com/media/b48433_e095f1bc2c4744d8aec6905ac565fef5~mv2.jpg/v1/fill/w_600,h_856,q_90/wedding-40.jpg', filename: 'wedding-40.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_7b28cc5c66ad493db986c047dfa41637~mv2.jpg/v1/fill/w_600,h_900,q_90/wedding-41.jpg', filename: 'wedding-41.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_3ee4da0288f441a0a0010331b579556a~mv2.jpg/v1/fill/w_600,h_899,q_90/wedding-42.jpg', filename: 'wedding-42.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_95e709c35b204aebaff778102be03ea6~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-43.jpg', filename: 'wedding-43.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_e747ffa626164d239209d5db2e6a5652~mv2.jpg/v1/fill/w_600,h_799,q_90/wedding-44.jpg', filename: 'wedding-44.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_9e038b3d4eb1496388f3d0e427fd8d22~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-45.jpg', filename: 'wedding-45.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_61d5b78d3dec450fb4cc1a147c50d40a~mv2.jpg/v1/fill/w_600,h_800,q_90/wedding-46.jpg', filename: 'wedding-46.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_f3e3852e485c47ae8ebe6ca101d053bd~mv2.jpg/v1/fill/w_600,h_799,q_90/wedding-47.jpg', filename: 'wedding-47.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1e70a072164a4ab2af28001e52549dbb~mv2.jpg/v1/fill/w_600,h_902,q_90/wedding-48.jpg', filename: 'wedding-48.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_ea23be6a0e0d42adbfe43a3233bfce36~mv2.jpg/v1/fill/w_600,h_907,q_90/wedding-49.jpg', filename: 'wedding-49.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_daaf2e599ffe4561815e721bd25ca51e~mv2.jpg/v1/fill/w_600,h_749,q_90/wedding-50.jpg', filename: 'wedding-50.jpg' }
  ],
  'celebration-cakes': [
    { url: 'https://static.wixstatic.com/media/b48433_57e1524bea464e08a48db7d3ea12cbc6~mv2.jpg/v1/fill/w_600,h_754,q_90/celebration-01.jpg', filename: 'celebration-01.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_199e4d0e9fca4414be28938d95e2b91d~mv2.jpg/v1/fill/w_600,h_905,q_90/celebration-02.jpg', filename: 'celebration-02.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_22bc4d83f30e4566911225647c6f739e~mv2.jpg/v1/fill/w_600,h_900,q_90/celebration-03.jpg', filename: 'celebration-03.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1429b604fcf942c98c3c134266891128~mv2.jpg/v1/fill/w_600,h_679,q_90/celebration-04.jpg', filename: 'celebration-04.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1a7facd22c774551b1433ce53a088039~mv2.jpg/v1/fill/w_600,h_667,q_90/celebration-05.jpg', filename: 'celebration-05.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_fc06823b93c94dfbbf078c4c65ebe33d~mv2.jpg/v1/fill/w_600,h_672,q_90/celebration-06.jpg', filename: 'celebration-06.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d579a1a6b1e145b8bed7802fc6478bc4~mv2.jpg/v1/fill/w_600,h_750,q_90/celebration-07.jpg', filename: 'celebration-07.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_ac096df8359644abbe408eca91d7e953~mv2.jpg/v1/fill/w_600,h_660,q_90/celebration-08.jpg', filename: 'celebration-08.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_660dc3505bf64c69871b332c49db3bb9~mv2.jpg/v1/fill/w_600,h_600,q_90/celebration-09.jpg', filename: 'celebration-09.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_abeddc76f3b84095be6700cc3975424c~mv2.jpg/v1/fill/w_600,h_722,q_90/celebration-10.jpg', filename: 'celebration-10.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_8557bcc2a80a4ff4a57ad81863c3977a~mv2.jpg/v1/fill/w_600,h_720,q_90/celebration-11.jpg', filename: 'celebration-11.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_c36c3104e6b443c5ba4db078e9cc9b22~mv2.jpg/v1/fill/w_600,h_750,q_90/celebration-12.jpg', filename: 'celebration-12.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_3099e5e237474d70b96651dae021b74a~mv2.jpg/v1/fill/w_600,h_750,q_90/celebration-13.jpg', filename: 'celebration-13.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d68a5296793c46e49eba6602f4636f34~mv2.jpg/v1/fill/w_600,h_600,q_90/celebration-14.jpg', filename: 'celebration-14.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_be2e23206b33412882488f54b3539f9b~mv2.jpg/v1/fill/w_600,h_600,q_90/celebration-15.jpg', filename: 'celebration-15.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_c5c53f47de274c879654ec85dc8af76f~mv2.jpg/v1/fill/w_600,h_544,q_90/celebration-16.jpg', filename: 'celebration-16.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_22a82230f4244f0d90ed278d9540f9a2~mv2.jpg/v1/fill/w_600,h_667,q_90/celebration-17.jpg', filename: 'celebration-17.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_69d6af064b0047d7bf6b7e6818e59121~mv2.jpg/v1/fill/w_600,h_638,q_90/celebration-18.jpg', filename: 'celebration-18.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_316870fe166a4176b9d9ed89eb9d64ae~mv2.jpg/v1/fill/w_600,h_737,q_90/celebration-19.jpg', filename: 'celebration-19.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_a19c95472a2140e18f9865974b678d8e~mv2.jpg/v1/fill/w_600,h_730,q_90/celebration-20.jpg', filename: 'celebration-20.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d6759e12b30f4ccfad044d661198941a~mv2.jpg/v1/fill/w_600,h_713,q_90/celebration-21.jpg', filename: 'celebration-21.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_bad89b00dd87487cae3c349638975517~mv2.jpg/v1/fill/w_600,h_685,q_90/celebration-22.jpg', filename: 'celebration-22.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_10419a1d5e8f494282b80020064f77b4~mv2.jpg/v1/fill/w_600,h_733,q_90/celebration-23.jpg', filename: 'celebration-23.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_5ef86c127a404286a36e8d618d846629~mv2.jpg/v1/fill/w_600,h_835,q_90/celebration-24.jpg', filename: 'celebration-24.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_023c688e4ed54e51b8e734cbd7807a5f~mv2.jpg/v1/fill/w_600,h_679,q_90/celebration-25.jpg', filename: 'celebration-25.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_cc9cd17338824e53b4a5f7f31f48e4f6~mv2.jpg/v1/fill/w_600,h_703,q_90/celebration-26.jpg', filename: 'celebration-26.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_6a2ee70e8c414be5b7d220893a61fe40~mv2.jpg/v1/fill/w_600,h_667,q_90/celebration-27.jpg', filename: 'celebration-27.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_f7ee2c2bf23b4379bae4963a032e9584~mv2.jpg/v1/fill/w_600,h_749,q_90/celebration-28.jpg', filename: 'celebration-28.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1dff768b6f6b48f4a2a9efbeccc1fdef~mv2.jpg/v1/fill/w_600,h_830,q_90/celebration-29.jpg', filename: 'celebration-29.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_604aedb2093448adae766b06fc14135d~mv2.jpg/v1/fill/w_600,h_954,q_90/celebration-30.jpg', filename: 'celebration-30.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_33a84f71a4f543e0b0f921139f76fc4d~mv2.jpg/v1/fill/w_600,h_668,q_90/celebration-31.jpg', filename: 'celebration-31.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_1cf832ad75db45adbe74c46faad2f071~mv2.jpg/v1/fill/w_600,h_749,q_90/celebration-32.jpg', filename: 'celebration-32.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_2d8717c9713f4b269548818d9019dad7~mv2.jpg/v1/fill/w_600,h_1066,q_90/celebration-33.jpg', filename: 'celebration-33.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_5abef87ac70b4d40b1952d92b0c506aa~mv2.png/v1/fill/w_600,h_747,q_90/celebration-34.png', filename: 'celebration-34.png' },
    { url: 'https://static.wixstatic.com/media/b48433_b0f0fba042244a1e85f2ee962e5e89e8~mv2.jpg/v1/fill/w_600,h_813,q_90/celebration-35.jpg', filename: 'celebration-35.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_d70dea1f8c3645cfb72c993e234f09d3~mv2.jpg/v1/fill/w_600,h_724,q_90/celebration-36.jpg', filename: 'celebration-36.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_da7d2deb6d344c7ab0fb7cc8689687c4~mv2.jpg/v1/fill/w_600,h_712,q_90/celebration-37.jpg', filename: 'celebration-37.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_15632d38d9724959bd90015dc8cd7ded~mv2.jpg/v1/fill/w_600,h_501,q_90/celebration-38.jpg', filename: 'celebration-38.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_9db7a2c4efcf4430bb7bc25d572aa8a3~mv2.png/v1/fill/w_600,h_724,q_90/celebration-39.png', filename: 'celebration-39.png' },
    { url: 'https://static.wixstatic.com/media/b48433_bc19c7f24a5447ed8f30aec7a753e5c2~mv2.jpg/v1/fill/w_600,h_749,q_90/celebration-40.jpg', filename: 'celebration-40.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_7cee4bc2cead4a50badd7c3bb6c554f9~mv2.jpg/v1/fill/w_600,h_710,q_90/celebration-41.jpg', filename: 'celebration-41.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_f9f961d309c04a56ae9a66b7830b8205~mv2.jpg/v1/fill/w_600,h_685,q_90/celebration-42.jpg', filename: 'celebration-42.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_08e8b9e434114afe94e7737f8f4fe1e0~mv2.jpg/v1/fill/w_600,h_749,q_90/celebration-43.jpg', filename: 'celebration-43.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_e89efeaab142482da4ceb0f7387a273d~mv2.jpg/v1/fill/w_600,h_776,q_90/celebration-44.jpg', filename: 'celebration-44.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_ff65ee7b2d0e4c32a016c904756dba2b~mv2.jpg/v1/fill/w_600,h_642,q_90/celebration-45.jpg', filename: 'celebration-45.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_564e657c0c6c443cabdf228a69217a29~mv2.jpg/v1/fill/w_600,h_628,q_90/celebration-46.jpg', filename: 'celebration-46.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_fcc49f09d7ad44b485e94b4079fee42a~mv2.jpg/v1/fill/w_600,h_900,q_90/celebration-47.jpg', filename: 'celebration-47.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_5a79cacda1184a7c8c1ae48396b44e80~mv2.jpg/v1/fill/w_600,h_621,q_90/celebration-48.jpg', filename: 'celebration-48.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_bcf756620dd046a2b07ea4fdb54af126~mv2.jpg/v1/fill/w_600,h_800,q_90/celebration-49.jpg', filename: 'celebration-49.jpg' },
    { url: 'https://static.wixstatic.com/media/b48433_ca25ec626a7e418d8ee718b466248608~mv2.jpg/v1/fill/w_600,h_750,q_90/celebration-50.jpg', filename: 'celebration-50.jpg' }
  ]
};

const BASE_DIR = path.join(__dirname, '..', 'public', 'images');

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Follow redirect
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {}); // Delete partial file
      reject(err);
    });
  });
}

async function downloadAllImages() {
  let total = 0;
  let downloaded = 0;
  let failed = 0;

  // Count total
  for (const category in imageData) {
    total += imageData[category].length;
  }

  console.log(`Starting download of ${total} images...\n`);

  for (const category in imageData) {
    const categoryDir = path.join(BASE_DIR, category);

    console.log(`\n📁 Downloading ${category} (${imageData[category].length} images)...`);

    for (const image of imageData[category]) {
      const filepath = path.join(categoryDir, image.filename);

      // Skip if already exists
      if (fs.existsSync(filepath)) {
        console.log(`  ⏭️  Skipping ${image.filename} (exists)`);
        downloaded++;
        continue;
      }

      try {
        await downloadImage(image.url, filepath);
        downloaded++;
        console.log(`  ✅ ${image.filename}`);
      } catch (err) {
        failed++;
        console.error(`  ❌ ${image.filename}: ${err.message}`);
      }
    }
  }

  console.log(`\n========================================`);
  console.log(`Download complete!`);
  console.log(`  ✅ Downloaded: ${downloaded}`);
  console.log(`  ❌ Failed: ${failed}`);
  console.log(`  📁 Location: ${BASE_DIR}`);
}

downloadAllImages();
