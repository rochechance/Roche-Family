const ASSETS_CATALOG = `
VT, Vanguard Total World Stock ETF (VT), United States, Global Equity, 股票
ANT, Anthropic (ANT), United States, Artificial Intelligence, 股票
GOOGL, Alphabet (GOOGL), United States, Internet, 股票
META, Meta Platforms (META), United States, Social Media, 股票
AAPL, Apple (AAPL), United States, Consumer Electronics, 股票
OPENAI, OpenAI, United States, Artificial Intelligence, 股票
BYTEDANCE, ByteDance, China, Internet, 股票
CASH, Long-Term Cash Reserve, United States, Cash, 股票
`;
const TRANSACTIONS_LOG = `
20261221, 入金, CASH, 100000000.00, , Initial funding
20261221, 买入, VT, 49999869.60, 337290, Vanguard Total World Stock ETF
20261222, 买入, ANT, 8333226.00, 56116, Anthropic
20261222, 买入, GOOGL, 8333105.04, 28719, Alphabet (Google)
20261222, 买入, META, 8333199.66, 11534, Meta Platforms
20261222, 买入, AAPL, 8333073.65, 24365, Apple
20270121, 入金, CASH, 501233.13, , Monthly surplus
20270221, 入金, CASH, 502469.31, , Monthly surplus
20270321, 买入, VT, 90667.54, 453, Vanguard Total World Stock ETF
20270321, 买入, ANT, 90667.54, 453, Anthropic
20270321, 买入, GOOGL, 90667.54, 453, Alphabet (Google)
20270321, 买入, META, 90667.54, 453, Meta Platforms
20270321, 买入, AAPL, 90667.54, 453, Apple
20270321, 入金, CASH, 503708.54, , Monthly surplus
20270421, 入金, CASH, 504950.82, , Monthly surplus
20270521, 入金, CASH, 506196.16, , Monthly surplus
20270621, 买入, VT, 91340.02, 457, Vanguard Total World Stock ETF
20270621, 买入, ANT, 91340.02, 457, Anthropic
20270621, 买入, GOOGL, 91340.02, 457, Alphabet (Google)
20270621, 买入, META, 91340.02, 457, Meta Platforms
20270621, 买入, AAPL, 91340.02, 457, Apple
20270621, 入金, CASH, 507444.58, , Monthly surplus
20270721, 入金, CASH, 508696.07, , Monthly surplus
20270821, 入金, CASH, 509950.66, , Monthly surplus
20270921, 买入, VT, 92017.50, 460, Vanguard Total World Stock ETF
20270921, 买入, ANT, 92017.50, 460, Anthropic
20270921, 买入, GOOGL, 92017.50, 460, Alphabet (Google)
20270921, 买入, META, 92017.50, 460, Meta Platforms
20270921, 买入, AAPL, 92017.50, 460, Apple
20270921, 入金, CASH, 511208.33, , Monthly surplus
20271021, 入金, CASH, 512469.11, , Monthly surplus
20271121, 入金, CASH, 513733.00, , Monthly surplus
20271221, 买入, VT, 92700.00, 464, Vanguard Total World Stock ETF
20271221, 买入, ANT, 92700.00, 464, Anthropic
20271221, 买入, GOOGL, 92700.00, 464, Alphabet (Google)
20271221, 买入, META, 92700.00, 464, Meta Platforms
20271221, 买入, AAPL, 92700.00, 464, Apple
20271221, 入金, CASH, 515000.00, , Monthly surplus
20280121, 入金, CASH, 516270.13, , Monthly surplus
20280221, 入金, CASH, 517543.39, , Monthly surplus
20280321, 买入, VT, 93387.56, 467, Vanguard Total World Stock ETF
20280321, 买入, ANT, 93387.56, 467, Anthropic
20280321, 买入, GOOGL, 93387.56, 467, Alphabet (Google)
20280321, 买入, META, 93387.56, 467, Meta Platforms
20280321, 买入, AAPL, 93387.56, 467, Apple
20280321, 入金, CASH, 518819.79, , Monthly surplus
20280421, 入金, CASH, 520099.34, , Monthly surplus
20280521, 入金, CASH, 521382.05, , Monthly surplus
20280621, 买入, VT, 94080.22, 470, Vanguard Total World Stock ETF
20280621, 买入, ANT, 94080.22, 470, Anthropic
20280621, 买入, GOOGL, 94080.22, 470, Alphabet (Google)
20280621, 买入, META, 94080.22, 470, Meta Platforms
20280621, 买入, AAPL, 94080.22, 470, Apple
20280621, 入金, CASH, 522667.92, , Monthly surplus
20280721, 入金, CASH, 523956.96, , Monthly surplus
20280821, 入金, CASH, 525249.17, , Monthly surplus
20280921, 买入, VT, 94778.02, 474, Vanguard Total World Stock ETF
20280921, 买入, ANT, 94778.02, 474, Anthropic
20280921, 买入, GOOGL, 94778.02, 474, Alphabet (Google)
20280921, 买入, META, 94778.02, 474, Meta Platforms
20280921, 买入, AAPL, 94778.02, 474, Apple
20280921, 入金, CASH, 526544.58, , Monthly surplus
20281021, 入金, CASH, 527843.18, , Monthly surplus
20281121, 入金, CASH, 529144.99, , Monthly surplus
20281221, 买入, VT, 95481.00, 477, Vanguard Total World Stock ETF
20281221, 买入, ANT, 95481.00, 477, Anthropic
20281221, 买入, GOOGL, 95481.00, 477, Alphabet (Google)
20281221, 买入, META, 95481.00, 477, Meta Platforms
20281221, 买入, AAPL, 95481.00, 477, Apple
20281221, 入金, CASH, 530450.00, , Monthly surplus
20290121, 入金, CASH, 531758.23, , Monthly surplus
20290221, 入金, CASH, 533069.69, , Monthly surplus
20290321, 买入, VT, 96189.19, 481, Vanguard Total World Stock ETF
20290321, 买入, ANT, 96189.19, 481, Anthropic
20290321, 买入, GOOGL, 96189.19, 481, Alphabet (Google)
20290321, 买入, META, 96189.19, 481, Meta Platforms
20290321, 买入, AAPL, 96189.19, 481, Apple
20290321, 入金, CASH, 534384.39, , Monthly surplus
20290421, 入金, CASH, 535702.32, , Monthly surplus
20290521, 入金, CASH, 537023.51, , Monthly surplus
20290621, 买入, VT, 96902.63, 485, Vanguard Total World Stock ETF
20290621, 买入, ANT, 96902.63, 485, Anthropic
20290621, 买入, GOOGL, 96902.63, 485, Alphabet (Google)
20290621, 买入, META, 96902.63, 485, Meta Platforms
20290621, 买入, AAPL, 96902.63, 485, Apple
20290621, 入金, CASH, 538347.95, , Monthly surplus
20290721, 入金, CASH, 539675.66, , Monthly surplus
20290821, 入金, CASH, 541006.65, , Monthly surplus
20290921, 买入, VT, 97621.37, 488, Vanguard Total World Stock ETF
20290921, 买入, ANT, 97621.37, 488, Anthropic
20290921, 买入, GOOGL, 97621.37, 488, Alphabet (Google)
20290921, 买入, META, 97621.37, 488, Meta Platforms
20290921, 买入, AAPL, 97621.37, 488, Apple
20290921, 入金, CASH, 542340.92, , Monthly surplus
20291021, 入金, CASH, 543678.48, , Monthly surplus
20291121, 入金, CASH, 545019.34, , Monthly surplus
20291221, 买入, VT, 98345.43, 492, Vanguard Total World Stock ETF
20291221, 买入, ANT, 98345.43, 492, Anthropic
20291221, 买入, GOOGL, 98345.43, 492, Alphabet (Google)
20291221, 买入, META, 98345.43, 492, Meta Platforms
20291221, 买入, AAPL, 98345.43, 492, Apple
20291221, 入金, CASH, 546363.50, , Monthly surplus
20300121, 入金, CASH, 547710.98, , Monthly surplus
20300221, 入金, CASH, 549061.78, , Monthly surplus
20300321, 买入, VT, 99074.87, 495, Vanguard Total World Stock ETF
20300321, 买入, ANT, 99074.87, 495, Anthropic
20300321, 买入, GOOGL, 99074.87, 495, Alphabet (Google)
20300321, 买入, META, 99074.87, 495, Meta Platforms
20300321, 买入, AAPL, 99074.87, 495, Apple
20300321, 入金, CASH, 550415.92, , Monthly surplus
20300421, 入金, CASH, 551773.39, , Monthly surplus
20300521, 入金, CASH, 553134.21, , Monthly surplus
20300621, 买入, VT, 99809.71, 499, Vanguard Total World Stock ETF
20300621, 买入, ANT, 99809.71, 499, Anthropic
20300621, 买入, GOOGL, 99809.71, 499, Alphabet (Google)
20300621, 买入, META, 99809.71, 499, Meta Platforms
20300621, 买入, AAPL, 99809.71, 499, Apple
20300621, 入金, CASH, 554498.39, , Monthly surplus
20300721, 入金, CASH, 555865.93, , Monthly surplus
20300821, 入金, CASH, 557236.85, , Monthly surplus
20300921, 买入, VT, 100550.01, 503, Vanguard Total World Stock ETF
20300921, 买入, ANT, 100550.01, 503, Anthropic
20300921, 买入, GOOGL, 100550.01, 503, Alphabet (Google)
20300921, 买入, META, 100550.01, 503, Meta Platforms
20300921, 买入, AAPL, 100550.01, 503, Apple
20300921, 入金, CASH, 558611.15, , Monthly surplus
20301021, 入金, CASH, 559988.83, , Monthly surplus
20301121, 入金, CASH, 561369.92, , Monthly surplus
20301221, 买入, VT, 101295.79, 506, Vanguard Total World Stock ETF
20301221, 买入, ANT, 101295.79, 506, Anthropic
20301221, 买入, GOOGL, 101295.79, 506, Alphabet (Google)
20301221, 买入, META, 101295.79, 506, Meta Platforms
20301221, 买入, AAPL, 101295.79, 506, Apple
20301221, 入金, CASH, 562754.41, , Monthly surplus
20310121, 入金, CASH, 564142.31, , Monthly surplus
20310221, 入金, CASH, 565533.64, , Monthly surplus
20310321, 买入, VT, 102047.11, 510, Vanguard Total World Stock ETF
20310321, 买入, ANT, 102047.11, 510, Anthropic
20310321, 买入, GOOGL, 102047.11, 510, Alphabet (Google)
20310321, 买入, META, 102047.11, 510, Meta Platforms
20310321, 买入, AAPL, 102047.11, 510, Apple
20310321, 入金, CASH, 566928.39, , Monthly surplus
20310421, 入金, CASH, 568326.59, , Monthly surplus
20310521, 入金, CASH, 569728.24, , Monthly surplus
20310621, 买入, VT, 102804.00, 514, Vanguard Total World Stock ETF
20310621, 买入, ANT, 102804.00, 514, Anthropic
20310621, 买入, GOOGL, 102804.00, 514, Alphabet (Google)
20310621, 买入, META, 102804.00, 514, Meta Platforms
20310621, 买入, AAPL, 102804.00, 514, Apple
20310621, 入金, CASH, 571133.34, , Monthly surplus
20310721, 入金, CASH, 572541.91, , Monthly surplus
20310821, 入金, CASH, 573953.96, , Monthly surplus
20310921, 买入, VT, 103566.51, 518, Vanguard Total World Stock ETF
20310921, 买入, ANT, 103566.51, 518, Anthropic
20310921, 买入, GOOGL, 103566.51, 518, Alphabet (Google)
20310921, 买入, META, 103566.51, 518, Meta Platforms
20310921, 买入, AAPL, 103566.51, 518, Apple
20310921, 入金, CASH, 575369.48, , Monthly surplus
20311021, 入金, CASH, 576788.50, , Monthly surplus
20311121, 入金, CASH, 578211.01, , Monthly surplus
20311221, 买入, VT, 104334.67, 522, Vanguard Total World Stock ETF
20311221, 买入, ANT, 104334.67, 522, Anthropic
20311221, 买入, GOOGL, 104334.67, 522, Alphabet (Google)
20311221, 买入, META, 104334.67, 522, Meta Platforms
20311221, 买入, AAPL, 104334.67, 522, Apple
20311221, 入金, CASH, 579637.04, , Monthly surplus
20320121, 入金, CASH, 581066.58, , Monthly surplus
20320221, 入金, CASH, 582499.65, , Monthly surplus
20320321, 买入, VT, 105108.52, 526, Vanguard Total World Stock ETF
20320321, 买入, ANT, 105108.52, 526, Anthropic
20320321, 买入, GOOGL, 105108.52, 526, Alphabet (Google)
20320321, 买入, META, 105108.52, 526, Meta Platforms
20320321, 买入, AAPL, 105108.52, 526, Apple
20320321, 入金, CASH, 583936.25, , Monthly surplus
20320421, 入金, CASH, 585376.39, , Monthly surplus
20320521, 入金, CASH, 586820.09, , Monthly surplus
20320621, 买入, VT, 105888.12, 529, Vanguard Total World Stock ETF
20320621, 买入, ANT, 105888.12, 529, Anthropic
20320621, 买入, GOOGL, 105888.12, 529, Alphabet (Google)
20320621, 买入, META, 105888.12, 529, Meta Platforms
20320621, 买入, AAPL, 105888.12, 529, Apple
20320621, 入金, CASH, 588267.34, , Monthly surplus
20320721, 入金, CASH, 589718.17, , Monthly surplus
20320821, 入金, CASH, 591172.57, , Monthly surplus
20320921, 买入, VT, 106673.50, 533, Vanguard Total World Stock ETF
20320921, 买入, ANT, 106673.50, 533, Anthropic
20320921, 买入, GOOGL, 106673.50, 533, Alphabet (Google)
20320921, 买入, META, 106673.50, 533, Meta Platforms
20320921, 买入, AAPL, 106673.50, 533, Apple
20320921, 入金, CASH, 592630.56, , Monthly surplus
20321021, 入金, CASH, 594092.15, , Monthly surplus
20321121, 入金, CASH, 595557.34, , Monthly surplus
20321221, 买入, VT, 107464.71, 537, Vanguard Total World Stock ETF
20321221, 买入, ANT, 107464.71, 537, Anthropic
20321221, 买入, GOOGL, 107464.71, 537, Alphabet (Google)
20321221, 买入, META, 107464.71, 537, Meta Platforms
20321221, 买入, AAPL, 107464.71, 537, Apple
20321221, 入金, CASH, 597026.15, , Monthly surplus
20330121, 入金, CASH, 598498.58, , Monthly surplus
20330221, 入金, CASH, 599974.63, , Monthly surplus
20330321, 买入, VT, 108261.78, 541, Vanguard Total World Stock ETF
20330321, 买入, ANT, 108261.78, 541, Anthropic
20330321, 买入, GOOGL, 108261.78, 541, Alphabet (Google)
20330321, 买入, META, 108261.78, 541, Meta Platforms
20330321, 买入, AAPL, 108261.78, 541, Apple
20330321, 入金, CASH, 601454.33, , Monthly surplus
20330421, 入金, CASH, 602937.68, , Monthly surplus
20330521, 入金, CASH, 604424.69, , Monthly surplus
20330621, 买入, VT, 109064.77, 545, Vanguard Total World Stock ETF
20330621, 买入, ANT, 109064.77, 545, Anthropic
20330621, 买入, GOOGL, 109064.77, 545, Alphabet (Google)
20330621, 买入, META, 109064.77, 545, Meta Platforms
20330621, 买入, AAPL, 109064.77, 545, Apple
20330621, 入金, CASH, 605915.36, , Monthly surplus
20330721, 入金, CASH, 607409.71, , Monthly surplus
20330821, 入金, CASH, 608907.75, , Monthly surplus
20330921, 买入, VT, 109873.71, 549, Vanguard Total World Stock ETF
20330921, 买入, ANT, 109873.71, 549, Anthropic
20330921, 买入, GOOGL, 109873.71, 549, Alphabet (Google)
20330921, 买入, META, 109873.71, 549, Meta Platforms
20330921, 买入, AAPL, 109873.71, 549, Apple
20330921, 入金, CASH, 610409.48, , Monthly surplus
20331021, 入金, CASH, 611914.92, , Monthly surplus
20331121, 入金, CASH, 613424.06, , Monthly surplus
20331221, 买入, VT, 110688.65, 553, Vanguard Total World Stock ETF
20331221, 买入, ANT, 110688.65, 553, Anthropic
20331221, 买入, GOOGL, 110688.65, 553, Alphabet (Google)
20331221, 买入, META, 110688.65, 553, Meta Platforms
20331221, 买入, AAPL, 110688.65, 553, Apple
20331221, 入金, CASH, 614936.93, , Monthly surplus
20340121, 入金, CASH, 616453.53, , Monthly surplus
20340221, 入金, CASH, 617973.87, , Monthly surplus
20340321, 买入, VT, 111509.63, 558, Vanguard Total World Stock ETF
20340321, 买入, ANT, 111509.63, 558, Anthropic
20340321, 买入, GOOGL, 111509.63, 558, Alphabet (Google)
20340321, 买入, META, 111509.63, 558, Meta Platforms
20340321, 买入, AAPL, 111509.63, 558, Apple
20340321, 入金, CASH, 619497.96, , Monthly surplus
20340421, 入金, CASH, 621025.81, , Monthly surplus
20340521, 入金, CASH, 622557.43, , Monthly surplus
20340621, 买入, VT, 112336.71, 562, Vanguard Total World Stock ETF
20340621, 买入, ANT, 112336.71, 562, Anthropic
20340621, 买入, GOOGL, 112336.71, 562, Alphabet (Google)
20340621, 买入, META, 112336.71, 562, Meta Platforms
20340621, 买入, AAPL, 112336.71, 562, Apple
20340621, 入金, CASH, 624092.82, , Monthly surplus
20340721, 入金, CASH, 625632.01, , Monthly surplus
20340821, 入金, CASH, 627174.98, , Monthly surplus
20340921, 买入, VT, 113169.92, 566, Vanguard Total World Stock ETF
20340921, 买入, ANT, 113169.92, 566, Anthropic
20340921, 买入, GOOGL, 113169.92, 566, Alphabet (Google)
20340921, 买入, META, 113169.92, 566, Meta Platforms
20340921, 买入, AAPL, 113169.92, 566, Apple
20340921, 入金, CASH, 628721.77, , Monthly surplus
20341021, 入金, CASH, 630272.36, , Monthly surplus
20341121, 入金, CASH, 631826.79, , Monthly surplus
20341221, 买入, VT, 114009.31, 570, Vanguard Total World Stock ETF
20341221, 买入, ANT, 114009.31, 570, Anthropic
20341221, 买入, GOOGL, 114009.31, 570, Alphabet (Google)
20341221, 买入, META, 114009.31, 570, Meta Platforms
20341221, 买入, AAPL, 114009.31, 570, Apple
20341221, 入金, CASH, 633385.04, , Monthly surplus
20350121, 入金, CASH, 634947.14, , Monthly surplus
20350221, 入金, CASH, 636513.09, , Monthly surplus
20350321, 买入, VT, 114854.92, 574, Vanguard Total World Stock ETF
20350321, 买入, ANT, 114854.92, 574, Anthropic
20350321, 买入, GOOGL, 114854.92, 574, Alphabet (Google)
20350321, 买入, META, 114854.92, 574, Meta Platforms
20350321, 买入, AAPL, 114854.92, 574, Apple
20350321, 入金, CASH, 638082.90, , Monthly surplus
20350421, 入金, CASH, 639656.59, , Monthly surplus
20350521, 入金, CASH, 641234.15, , Monthly surplus
20350621, 买入, VT, 115706.81, 579, Vanguard Total World Stock ETF
20350621, 买入, ANT, 115706.81, 579, Anthropic
20350621, 买入, GOOGL, 115706.81, 579, Alphabet (Google)
20350621, 买入, META, 115706.81, 579, Meta Platforms
20350621, 买入, AAPL, 115706.81, 579, Apple
20350621, 入金, CASH, 642815.61, , Monthly surplus
20350721, 入金, CASH, 644400.97, , Monthly surplus
20350821, 入金, CASH, 645990.23, , Monthly surplus
20350921, 买入, VT, 116565.02, 583, Vanguard Total World Stock ETF
20350921, 买入, ANT, 116565.02, 583, Anthropic
20350921, 买入, GOOGL, 116565.02, 583, Alphabet (Google)
20350921, 买入, META, 116565.02, 583, Meta Platforms
20350921, 买入, AAPL, 116565.02, 583, Apple
20350921, 入金, CASH, 647583.42, , Monthly surplus
20351021, 入金, CASH, 649180.53, , Monthly surplus
20351121, 入金, CASH, 650781.59, , Monthly surplus
20351221, 买入, VT, 117429.59, 587, Vanguard Total World Stock ETF
20351221, 买入, ANT, 117429.59, 587, Anthropic
20351221, 买入, GOOGL, 117429.59, 587, Alphabet (Google)
20351221, 买入, META, 117429.59, 587, Meta Platforms
20351221, 买入, AAPL, 117429.59, 587, Apple
20351221, 入金, CASH, 652386.59, , Monthly surplus
20360121, 入金, CASH, 653995.55, , Monthly surplus
20360221, 入金, CASH, 655608.48, , Monthly surplus
20360321, 买入, VT, 118300.57, 592, Vanguard Total World Stock ETF
20360321, 买入, ANT, 118300.57, 592, Anthropic
20360321, 买入, GOOGL, 118300.57, 592, Alphabet (Google)
20360321, 买入, META, 118300.57, 592, Meta Platforms
20360321, 买入, AAPL, 118300.57, 592, Apple
20360321, 入金, CASH, 657225.39, , Monthly surplus
20360421, 入金, CASH, 658846.29, , Monthly surplus
20360521, 入金, CASH, 660471.18, , Monthly surplus
20360621, 买入, VT, 119178.01, 596, Vanguard Total World Stock ETF
20360621, 买入, ANT, 119178.01, 596, Anthropic
20360621, 买入, GOOGL, 119178.01, 596, Alphabet (Google)
20360621, 买入, META, 119178.01, 596, Meta Platforms
20360621, 买入, AAPL, 119178.01, 596, Apple
20360621, 入金, CASH, 662100.08, , Monthly surplus
20360721, 入金, CASH, 663733.00, , Monthly surplus
20360821, 入金, CASH, 665369.94, , Monthly surplus
20360921, 买入, VT, 120061.97, 600, Vanguard Total World Stock ETF
20360921, 买入, ANT, 120061.97, 600, Anthropic
20360921, 买入, GOOGL, 120061.97, 600, Alphabet (Google)
20360921, 买入, META, 120061.97, 600, Meta Platforms
20360921, 买入, AAPL, 120061.97, 600, Apple
20360921, 入金, CASH, 667010.92, , Monthly surplus
20361021, 入金, CASH, 668655.95, , Monthly surplus
20361121, 入金, CASH, 670305.04, , Monthly surplus
20361221, 买入, VT, 120952.47, 605, Vanguard Total World Stock ETF
20361221, 买入, ANT, 120952.47, 605, Anthropic
20361221, 买入, GOOGL, 120952.47, 605, Alphabet (Google)
20361221, 买入, META, 120952.47, 605, Meta Platforms
20361221, 买入, AAPL, 120952.47, 605, Apple
20361221, 入金, CASH, 671958.19, , Monthly surplus
20370121, 入金, CASH, 673615.42, , Monthly surplus
20370221, 入金, CASH, 675276.74, , Monthly surplus
20370321, 买入, VT, 121849.59, 609, Vanguard Total World Stock ETF
20370321, 买入, ANT, 121849.59, 609, Anthropic
20370321, 买入, GOOGL, 121849.59, 609, Alphabet (Google)
20370321, 买入, META, 121849.59, 609, Meta Platforms
20370321, 买入, AAPL, 121849.59, 609, Apple
20370321, 入金, CASH, 676942.15, , Monthly surplus
20370421, 入金, CASH, 678611.67, , Monthly surplus
20370521, 入金, CASH, 680285.31, , Monthly surplus
20370621, 买入, VT, 122753.35, 614, Vanguard Total World Stock ETF
20370621, 买入, ANT, 122753.35, 614, Anthropic
20370621, 买入, GOOGL, 122753.35, 614, Alphabet (Google)
20370621, 买入, META, 122753.35, 614, Meta Platforms
20370621, 买入, AAPL, 122753.35, 614, Apple
20370621, 入金, CASH, 681963.08, , Monthly surplus
20370721, 入金, CASH, 683644.99, , Monthly surplus
20370821, 入金, CASH, 685331.04, , Monthly surplus
20370921, 买入, VT, 123663.82, 618, Vanguard Total World Stock ETF
20370921, 买入, ANT, 123663.82, 618, Anthropic
20370921, 买入, GOOGL, 123663.82, 618, Alphabet (Google)
20370921, 买入, META, 123663.82, 618, Meta Platforms
20370921, 买入, AAPL, 123663.82, 618, Apple
20370921, 入金, CASH, 687021.25, , Monthly surplus
20371021, 入金, CASH, 688715.63, , Monthly surplus
20371121, 入金, CASH, 690414.19, , Monthly surplus
20371221, 买入, VT, 124581.05, 623, Vanguard Total World Stock ETF
20371221, 买入, ANT, 124581.05, 623, Anthropic
20371221, 买入, GOOGL, 124581.05, 623, Alphabet (Google)
20371221, 买入, META, 124581.05, 623, Meta Platforms
20371221, 买入, AAPL, 124581.05, 623, Apple
20371221, 入金, CASH, 692116.94, , Monthly surplus
20380121, 入金, CASH, 693823.88, , Monthly surplus
20380221, 入金, CASH, 695535.04, , Monthly surplus
20380321, 买入, VT, 125505.07, 628, Vanguard Total World Stock ETF
20380321, 买入, ANT, 125505.07, 628, Anthropic
20380321, 买入, GOOGL, 125505.07, 628, Alphabet (Google)
20380321, 买入, META, 125505.07, 628, Meta Platforms
20380321, 买入, AAPL, 125505.07, 628, Apple
20380321, 入金, CASH, 697250.42, , Monthly surplus
20380421, 入金, CASH, 698970.02, , Monthly surplus
20380521, 入金, CASH, 700693.87, , Monthly surplus
20380621, 买入, VT, 126435.96, 632, Vanguard Total World Stock ETF
20380621, 买入, ANT, 126435.96, 632, Anthropic
20380621, 买入, GOOGL, 126435.96, 632, Alphabet (Google)
20380621, 买入, META, 126435.96, 632, Meta Platforms
20380621, 买入, AAPL, 126435.96, 632, Apple
20380621, 入金, CASH, 702421.97, , Monthly surplus
20380721, 入金, CASH, 704154.33, , Monthly surplus
20380821, 入金, CASH, 705890.97, , Monthly surplus
20380921, 买入, VT, 127373.74, 637, Vanguard Total World Stock ETF
20380921, 买入, ANT, 127373.74, 637, Anthropic
20380921, 买入, GOOGL, 127373.74, 637, Alphabet (Google)
20380921, 买入, META, 127373.74, 637, Meta Platforms
20380921, 买入, AAPL, 127373.74, 637, Apple
20380921, 入金, CASH, 707631.89, , Monthly surplus
20381021, 入金, CASH, 709377.10, , Monthly surplus
20381121, 入金, CASH, 711126.61, , Monthly surplus
20381221, 买入, VT, 128318.48, 642, Vanguard Total World Stock ETF
20381221, 买入, ANT, 128318.48, 642, Anthropic
20381221, 买入, GOOGL, 128318.48, 642, Alphabet (Google)
20381221, 买入, META, 128318.48, 642, Meta Platforms
20381221, 买入, AAPL, 128318.48, 642, Apple
20381221, 入金, CASH, 712880.44, , Monthly surplus
20390121, 入金, CASH, 714638.60, , Monthly surplus
20390221, 入金, CASH, 716401.09, , Monthly surplus
20390321, 买入, VT, 129270.23, 646, Vanguard Total World Stock ETF
20390321, 买入, ANT, 129270.23, 646, Anthropic
20390321, 买入, GOOGL, 129270.23, 646, Alphabet (Google)
20390321, 买入, META, 129270.23, 646, Meta Platforms
20390321, 买入, AAPL, 129270.23, 646, Apple
20390321, 入金, CASH, 718167.93, , Monthly surplus
20390421, 入金, CASH, 719939.12, , Monthly surplus
20390521, 入金, CASH, 721714.69, , Monthly surplus
20390621, 买入, VT, 130229.03, 651, Vanguard Total World Stock ETF
20390621, 买入, ANT, 130229.03, 651, Anthropic
20390621, 买入, GOOGL, 130229.03, 651, Alphabet (Google)
20390621, 买入, META, 130229.03, 651, Meta Platforms
20390621, 买入, AAPL, 130229.03, 651, Apple
20390621, 入金, CASH, 723494.63, , Monthly surplus
20390721, 入金, CASH, 725278.96, , Monthly surplus
20390821, 入金, CASH, 727067.70, , Monthly surplus
20390921, 买入, VT, 131194.95, 656, Vanguard Total World Stock ETF
20390921, 买入, ANT, 131194.95, 656, Anthropic
20390921, 买入, GOOGL, 131194.95, 656, Alphabet (Google)
20390921, 买入, META, 131194.95, 656, Meta Platforms
20390921, 买入, AAPL, 131194.95, 656, Apple
20390921, 入金, CASH, 728860.84, , Monthly surplus
20391021, 入金, CASH, 730658.41, , Monthly surplus
20391121, 入金, CASH, 732460.41, , Monthly surplus
20391221, 买入, VT, 132168.03, 661, Vanguard Total World Stock ETF
20391221, 买入, ANT, 132168.03, 661, Anthropic
20391221, 买入, GOOGL, 132168.03, 661, Alphabet (Google)
20391221, 买入, META, 132168.03, 661, Meta Platforms
20391221, 买入, AAPL, 132168.03, 661, Apple
20391221, 入金, CASH, 734266.86, , Monthly surplus
20400121, 入金, CASH, 736077.76, , Monthly surplus
20400221, 入金, CASH, 737893.12, , Monthly surplus
20400321, 买入, VT, 133148.33, 666, Vanguard Total World Stock ETF
20400321, 买入, ANT, 133148.33, 666, Anthropic
20400321, 买入, GOOGL, 133148.33, 666, Alphabet (Google)
20400321, 买入, META, 133148.33, 666, Meta Platforms
20400321, 买入, AAPL, 133148.33, 666, Apple
20400321, 入金, CASH, 739712.97, , Monthly surplus
20400421, 入金, CASH, 741537.30, , Monthly surplus
20400521, 入金, CASH, 743366.13, , Monthly surplus
20400621, 买入, VT, 134135.90, 671, Vanguard Total World Stock ETF
20400621, 买入, ANT, 134135.90, 671, Anthropic
20400621, 买入, GOOGL, 134135.90, 671, Alphabet (Google)
20400621, 买入, META, 134135.90, 671, Meta Platforms
20400621, 买入, AAPL, 134135.90, 671, Apple
20400621, 入金, CASH, 745199.47, , Monthly surplus
20400721, 入金, CASH, 747037.33, , Monthly surplus
20400821, 入金, CASH, 748879.73, , Monthly surplus
20400921, 买入, VT, 135130.80, 676, Vanguard Total World Stock ETF
20400921, 买入, ANT, 135130.80, 676, Anthropic
20400921, 买入, GOOGL, 135130.80, 676, Alphabet (Google)
20400921, 买入, META, 135130.80, 676, Meta Platforms
20400921, 买入, AAPL, 135130.80, 676, Apple
20400921, 入金, CASH, 750726.67, , Monthly surplus
20401021, 入金, CASH, 752578.16, , Monthly surplus
20401121, 入金, CASH, 754434.22, , Monthly surplus
20401221, 买入, VT, 136133.08, 681, Vanguard Total World Stock ETF
20401221, 买入, ANT, 136133.08, 681, Anthropic
20401221, 买入, GOOGL, 136133.08, 681, Alphabet (Google)
20401221, 买入, META, 136133.08, 681, Meta Platforms
20401221, 买入, AAPL, 136133.08, 681, Apple
20401221, 入金, CASH, 756294.86, , Monthly surplus
20410121, 入金, CASH, 758160.09, , Monthly surplus
20410221, 入金, CASH, 760029.92, , Monthly surplus
20410321, 买入, VT, 137142.78, 686, Vanguard Total World Stock ETF
20410321, 买入, ANT, 137142.78, 686, Anthropic
20410321, 买入, GOOGL, 137142.78, 686, Alphabet (Google)
20410321, 买入, META, 137142.78, 686, Meta Platforms
20410321, 买入, AAPL, 137142.78, 686, Apple
20410321, 入金, CASH, 761904.36, , Monthly surplus
20410421, 入金, CASH, 763783.42, , Monthly surplus
20410521, 入金, CASH, 765667.11, , Monthly surplus
20410621, 买入, VT, 138159.98, 691, Vanguard Total World Stock ETF
20410621, 买入, ANT, 138159.98, 691, Anthropic
20410621, 买入, GOOGL, 138159.98, 691, Alphabet (Google)
20410621, 买入, META, 138159.98, 691, Meta Platforms
20410621, 买入, AAPL, 138159.98, 691, Apple
20410621, 入金, CASH, 767555.46, , Monthly surplus
20410721, 入金, CASH, 769448.45, , Monthly surplus
20410821, 入金, CASH, 771346.12, , Monthly surplus
20410921, 买入, VT, 139184.72, 696, Vanguard Total World Stock ETF
20410921, 买入, ANT, 139184.72, 696, Anthropic
20410921, 买入, GOOGL, 139184.72, 696, Alphabet (Google)
20410921, 买入, META, 139184.72, 696, Meta Platforms
20410921, 买入, AAPL, 139184.72, 696, Apple
20410921, 入金, CASH, 773248.47, , Monthly surplus
20411021, 入金, CASH, 775155.51, , Monthly surplus
20411121, 入金, CASH, 777067.25, , Monthly surplus
20411221, 买入, VT, 140217.07, 701, Vanguard Total World Stock ETF
20411221, 买入, ANT, 140217.07, 701, Anthropic
20411221, 买入, GOOGL, 140217.07, 701, Alphabet (Google)
20411221, 买入, META, 140217.07, 701, Meta Platforms
20411221, 买入, AAPL, 140217.07, 701, Apple
20411221, 入金, CASH, 778983.71, , Monthly surplus
20420121, 入金, CASH, 780904.89, , Monthly surplus
20420221, 入金, CASH, 782830.81, , Monthly surplus
20420321, 买入, VT, 141257.07, 706, Vanguard Total World Stock ETF
20420321, 买入, ANT, 141257.07, 706, Anthropic
20420321, 买入, GOOGL, 141257.07, 706, Alphabet (Google)
20420321, 买入, META, 141257.07, 706, Meta Platforms
20420321, 买入, AAPL, 141257.07, 706, Apple
20420321, 入金, CASH, 784761.49, , Monthly surplus
20420421, 入金, CASH, 786696.92, , Monthly surplus
20420521, 入金, CASH, 788637.13, , Monthly surplus
20420621, 买入, VT, 142304.78, 712, Vanguard Total World Stock ETF
20420621, 买入, ANT, 142304.78, 712, Anthropic
20420621, 买入, GOOGL, 142304.78, 712, Alphabet (Google)
20420621, 买入, META, 142304.78, 712, Meta Platforms
20420621, 买入, AAPL, 142304.78, 712, Apple
20420621, 入金, CASH, 790582.12, , Monthly surplus
20420721, 入金, CASH, 792531.91, , Monthly surplus
20420821, 入金, CASH, 794486.50, , Monthly surplus
20420921, 买入, VT, 143360.27, 717, Vanguard Total World Stock ETF
20420921, 买入, ANT, 143360.27, 717, Anthropic
20420921, 买入, GOOGL, 143360.27, 717, Alphabet (Google)
20420921, 买入, META, 143360.27, 717, Meta Platforms
20420921, 买入, AAPL, 143360.27, 717, Apple
20420921, 入金, CASH, 796445.92, , Monthly surplus
20421021, 入金, CASH, 798410.17, , Monthly surplus
20421121, 入金, CASH, 800379.27, , Monthly surplus
20421221, 买入, VT, 144423.58, 722, Vanguard Total World Stock ETF
20421221, 买入, ANT, 144423.58, 722, Anthropic
20421221, 买入, GOOGL, 144423.58, 722, Alphabet (Google)
20421221, 买入, META, 144423.58, 722, Meta Platforms
20421221, 买入, AAPL, 144423.58, 722, Apple
20421221, 入金, CASH, 802353.22, , Monthly surplus
20430121, 入金, CASH, 804332.04, , Monthly surplus
20430221, 入金, CASH, 806315.74, , Monthly surplus
20430321, 买入, VT, 145494.78, 727, Vanguard Total World Stock ETF
20430321, 买入, ANT, 145494.78, 727, Anthropic
20430321, 买入, GOOGL, 145494.78, 727, Alphabet (Google)
20430321, 买入, META, 145494.78, 727, Meta Platforms
20430321, 买入, AAPL, 145494.78, 727, Apple
20430321, 入金, CASH, 808304.33, , Monthly surplus
20430421, 入金, CASH, 810297.83, , Monthly surplus
20430521, 入金, CASH, 812296.24, , Monthly surplus
20430621, 买入, VT, 146573.92, 733, Vanguard Total World Stock ETF
20430621, 买入, ANT, 146573.92, 733, Anthropic
20430621, 买入, GOOGL, 146573.92, 733, Alphabet (Google)
20430621, 买入, META, 146573.92, 733, Meta Platforms
20430621, 买入, AAPL, 146573.92, 733, Apple
20430621, 入金, CASH, 814299.58, , Monthly surplus
20430721, 入金, CASH, 816307.86, , Monthly surplus
20430821, 入金, CASH, 818321.10, , Monthly surplus
20430921, 买入, VT, 147661.07, 738, Vanguard Total World Stock ETF
20430921, 买入, ANT, 147661.07, 738, Anthropic
20430921, 买入, GOOGL, 147661.07, 738, Alphabet (Google)
20430921, 买入, META, 147661.07, 738, Meta Platforms
20430921, 买入, AAPL, 147661.07, 738, Apple
20430921, 入金, CASH, 820339.30, , Monthly surplus
20431021, 入金, CASH, 822362.48, , Monthly surplus
20431121, 入金, CASH, 824390.65, , Monthly surplus
20431221, 买入, VT, 148756.29, 744, Vanguard Total World Stock ETF
20431221, 买入, ANT, 148756.29, 744, Anthropic
20431221, 买入, GOOGL, 148756.29, 744, Alphabet (Google)
20431221, 买入, META, 148756.29, 744, Meta Platforms
20431221, 买入, AAPL, 148756.29, 744, Apple
20431221, 入金, CASH, 826423.82, , Monthly surplus
20440121, 入金, CASH, 828462.00, , Monthly surplus
20440221, 入金, CASH, 830505.21, , Monthly surplus
20440321, 买入, VT, 149859.62, 749, Vanguard Total World Stock ETF
20440321, 买入, ANT, 149859.62, 749, Anthropic
20440321, 买入, GOOGL, 149859.62, 749, Alphabet (Google)
20440321, 买入, META, 149859.62, 749, Meta Platforms
20440321, 买入, AAPL, 149859.62, 749, Apple
20440321, 入金, CASH, 832553.46, , Monthly surplus
20440421, 入金, CASH, 834606.76, , Monthly surplus
20440521, 入金, CASH, 836665.13, , Monthly surplus
20440621, 买入, VT, 150971.14, 755, Vanguard Total World Stock ETF
20440621, 买入, ANT, 150971.14, 755, Anthropic
20440621, 买入, GOOGL, 150971.14, 755, Alphabet (Google)
20440621, 买入, META, 150971.14, 755, Meta Platforms
20440621, 买入, AAPL, 150971.14, 755, Apple
20440621, 入金, CASH, 838728.57, , Monthly surplus
20440721, 入金, CASH, 840797.10, , Monthly surplus
20440821, 入金, CASH, 842870.73, , Monthly surplus
20440921, 买入, VT, 152090.91, 760, Vanguard Total World Stock ETF
20440921, 买入, ANT, 152090.91, 760, Anthropic
20440921, 买入, GOOGL, 152090.91, 760, Alphabet (Google)
20440921, 买入, META, 152090.91, 760, Meta Platforms
20440921, 买入, AAPL, 152090.91, 760, Apple
20440921, 入金, CASH, 844949.48, , Monthly surplus
20441021, 入金, CASH, 847033.35, , Monthly surplus
20441121, 入金, CASH, 849122.37, , Monthly surplus
20441221, 买入, VT, 153218.98, 766, Vanguard Total World Stock ETF
20441221, 买入, ANT, 153218.98, 766, Anthropic
20441221, 买入, GOOGL, 153218.98, 766, Alphabet (Google)
20441221, 买入, META, 153218.98, 766, Meta Platforms
20441221, 买入, AAPL, 153218.98, 766, Apple
20441221, 入金, CASH, 851216.53, , Monthly surplus
20450121, 入金, CASH, 853315.86, , Monthly surplus
20450221, 入金, CASH, 855420.37, , Monthly surplus
20450321, 买入, VT, 154355.41, 772, Vanguard Total World Stock ETF
20450321, 买入, ANT, 154355.41, 772, Anthropic
20450321, 买入, GOOGL, 154355.41, 772, Alphabet (Google)
20450321, 买入, META, 154355.41, 772, Meta Platforms
20450321, 买入, AAPL, 154355.41, 772, Apple
20450321, 入金, CASH, 857530.06, , Monthly surplus
20450421, 入金, CASH, 859644.97, , Monthly surplus
20450521, 入金, CASH, 861765.08, , Monthly surplus
20450621, 买入, VT, 155500.28, 778, Vanguard Total World Stock ETF
20450621, 买入, ANT, 155500.28, 778, Anthropic
20450621, 买入, GOOGL, 155500.28, 778, Alphabet (Google)
20450621, 买入, META, 155500.28, 778, Meta Platforms
20450621, 买入, AAPL, 155500.28, 778, Apple
20450621, 入金, CASH, 863890.43, , Monthly surplus
20450721, 入金, CASH, 866021.01, , Monthly surplus
20450821, 入金, CASH, 868156.86, , Monthly surplus
20450921, 买入, VT, 156653.63, 783, Vanguard Total World Stock ETF
20450921, 买入, ANT, 156653.63, 783, Anthropic
20450921, 买入, GOOGL, 156653.63, 783, Alphabet (Google)
20450921, 买入, META, 156653.63, 783, Meta Platforms
20450921, 买入, AAPL, 156653.63, 783, Apple
20450921, 入金, CASH, 870297.96, , Monthly surplus
20451021, 入金, CASH, 872444.35, , Monthly surplus
20451121, 入金, CASH, 874596.04, , Monthly surplus
20451221, 买入, VT, 157815.54, 789, Vanguard Total World Stock ETF
20451221, 买入, ANT, 157815.54, 789, Anthropic
20451221, 买入, GOOGL, 157815.54, 789, Alphabet (Google)
20451221, 买入, META, 157815.54, 789, Meta Platforms
20451221, 买入, AAPL, 157815.54, 789, Apple
20451221, 入金, CASH, 876753.03, , Monthly surplus
20460121, 入金, CASH, 878915.34, , Monthly surplus
20460221, 入金, CASH, 881082.98, , Monthly surplus
20460321, 买入, VT, 158986.07, 795, Vanguard Total World Stock ETF
20460321, 买入, ANT, 158986.07, 795, Anthropic
20460321, 买入, GOOGL, 158986.07, 795, Alphabet (Google)
20460321, 买入, META, 158986.07, 795, Meta Platforms
20460321, 买入, AAPL, 158986.07, 795, Apple
20460321, 入金, CASH, 883255.97, , Monthly surplus
20460421, 入金, CASH, 885434.31, , Monthly surplus
20460521, 入金, CASH, 887618.03, , Monthly surplus
20460621, 买入, VT, 160165.29, 801, Vanguard Total World Stock ETF
20460621, 买入, ANT, 160165.29, 801, Anthropic
20460621, 买入, GOOGL, 160165.29, 801, Alphabet (Google)
20460621, 买入, META, 160165.29, 801, Meta Platforms
20460621, 买入, AAPL, 160165.29, 801, Apple
20460621, 入金, CASH, 889807.14, , Monthly surplus
20460721, 入金, CASH, 892001.64, , Monthly surplus
20460821, 入金, CASH, 894201.56, , Monthly surplus
20460921, 买入, VT, 161353.24, 807, Vanguard Total World Stock ETF
20460921, 买入, ANT, 161353.24, 807, Anthropic
20460921, 买入, GOOGL, 161353.24, 807, Alphabet (Google)
20460921, 买入, META, 161353.24, 807, Meta Platforms
20460921, 买入, AAPL, 161353.24, 807, Apple
20460921, 入金, CASH, 896406.90, , Monthly surplus
20461021, 入金, CASH, 898617.68, , Monthly surplus
20461121, 入金, CASH, 900833.92, , Monthly surplus
20461221, 买入, VT, 162550.01, 813, Vanguard Total World Stock ETF
20461221, 买入, ANT, 162550.01, 813, Anthropic
20461221, 买入, GOOGL, 162550.01, 813, Alphabet (Google)
20461221, 买入, META, 162550.01, 813, Meta Platforms
20461221, 买入, AAPL, 162550.01, 813, Apple
20461221, 入金, CASH, 903055.62, , Monthly surplus
20470121, 入金, CASH, 905282.80, , Monthly surplus
20470221, 入金, CASH, 907515.47, , Monthly surplus
20470321, 买入, VT, 163755.66, 819, Vanguard Total World Stock ETF
20470321, 买入, ANT, 163755.66, 819, Anthropic
20470321, 买入, GOOGL, 163755.66, 819, Alphabet (Google)
20470321, 买入, META, 163755.66, 819, Meta Platforms
20470321, 买入, AAPL, 163755.66, 819, Apple
20470321, 入金, CASH, 909753.65, , Monthly surplus
20470421, 入金, CASH, 911997.34, , Monthly surplus
20470521, 入金, CASH, 914246.58, , Monthly surplus
20470621, 买入, VT, 164970.24, 825, Vanguard Total World Stock ETF
20470621, 买入, ANT, 164970.24, 825, Anthropic
20470621, 买入, GOOGL, 164970.24, 825, Alphabet (Google)
20470621, 买入, META, 164970.24, 825, Meta Platforms
20470621, 买入, AAPL, 164970.24, 825, Apple
20470621, 入金, CASH, 916501.35, , Monthly surplus
20470721, 入金, CASH, 918761.69, , Monthly surplus
20470821, 入金, CASH, 921027.61, , Monthly surplus
20470921, 买入, VT, 166193.84, 831, Vanguard Total World Stock ETF
20470921, 买入, ANT, 166193.84, 831, Anthropic
20470921, 买入, GOOGL, 166193.84, 831, Alphabet (Google)
20470921, 买入, META, 166193.84, 831, Meta Platforms
20470921, 买入, AAPL, 166193.84, 831, Apple
20470921, 入金, CASH, 923299.11, , Monthly surplus
20471021, 入金, CASH, 925576.21, , Monthly surplus
20471121, 入金, CASH, 927858.94, , Monthly surplus
20471221, 买入, VT, 167426.51, 837, Vanguard Total World Stock ETF
20471221, 买入, ANT, 167426.51, 837, Anthropic
20471221, 买入, GOOGL, 167426.51, 837, Alphabet (Google)
20471221, 买入, META, 167426.51, 837, Meta Platforms
20471221, 买入, AAPL, 167426.51, 837, Apple
20471221, 入金, CASH, 930147.29, , Monthly surplus
20480121, 入金, CASH, 932441.28, , Monthly surplus
20480221, 入金, CASH, 934740.93, , Monthly surplus
20480321, 买入, VT, 168668.33, 843, Vanguard Total World Stock ETF
20480321, 买入, ANT, 168668.33, 843, Anthropic
20480321, 买入, GOOGL, 168668.33, 843, Alphabet (Google)
20480321, 买入, META, 168668.33, 843, Meta Platforms
20480321, 买入, AAPL, 168668.33, 843, Apple
20480321, 入金, CASH, 937046.26, , Monthly surplus
20480421, 入金, CASH, 939357.26, , Monthly surplus
20480521, 入金, CASH, 941673.97, , Monthly surplus
20480621, 买入, VT, 169919.35, 850, Vanguard Total World Stock ETF
20480621, 买入, ANT, 169919.35, 850, Anthropic
20480621, 买入, GOOGL, 169919.35, 850, Alphabet (Google)
20480621, 买入, META, 169919.35, 850, Meta Platforms
20480621, 买入, AAPL, 169919.35, 850, Apple
20480621, 入金, CASH, 943996.39, , Monthly surplus
20480721, 入金, CASH, 946324.54, , Monthly surplus
20480821, 入金, CASH, 948658.44, , Monthly surplus
20480921, 买入, VT, 171179.66, 856, Vanguard Total World Stock ETF
20480921, 买入, ANT, 171179.66, 856, Anthropic
20480921, 买入, GOOGL, 171179.66, 856, Alphabet (Google)
20480921, 买入, META, 171179.66, 856, Meta Platforms
20480921, 买入, AAPL, 171179.66, 856, Apple
20480921, 入金, CASH, 950998.08, , Monthly surplus
20481021, 入金, CASH, 953343.50, , Monthly surplus
20481121, 入金, CASH, 955694.70, , Monthly surplus
20481221, 买入, VT, 172449.31, 862, Vanguard Total World Stock ETF
20481221, 买入, ANT, 172449.31, 862, Anthropic
20481221, 买入, GOOGL, 172449.31, 862, Alphabet (Google)
20481221, 买入, META, 172449.31, 862, Meta Platforms
20481221, 买入, AAPL, 172449.31, 862, Apple
20481221, 入金, CASH, 958051.70, , Monthly surplus
20490121, 入金, CASH, 960414.52, , Monthly surplus
20490221, 入金, CASH, 962783.16, , Monthly surplus
20490321, 买入, VT, 173728.38, 869, Vanguard Total World Stock ETF
20490321, 买入, ANT, 173728.38, 869, Anthropic
20490321, 买入, GOOGL, 173728.38, 869, Alphabet (Google)
20490321, 买入, META, 173728.38, 869, Meta Platforms
20490321, 买入, AAPL, 173728.38, 869, Apple
20490321, 入金, CASH, 965157.64, , Monthly surplus
20490421, 入金, CASH, 967537.98, , Monthly surplus
20490521, 入金, CASH, 969924.19, , Monthly surplus
20490621, 买入, VT, 175016.93, 875, Vanguard Total World Stock ETF
20490621, 买入, ANT, 175016.93, 875, Anthropic
20490621, 买入, GOOGL, 175016.93, 875, Alphabet (Google)
20490621, 买入, META, 175016.93, 875, Meta Platforms
20490621, 买入, AAPL, 175016.93, 875, Apple
20490621, 入金, CASH, 972316.29, , Monthly surplus
20490721, 入金, CASH, 974714.28, , Monthly surplus
20490821, 入金, CASH, 977118.19, , Monthly surplus
20490921, 买入, VT, 176315.04, 882, Vanguard Total World Stock ETF
20490921, 买入, ANT, 176315.04, 882, Anthropic
20490921, 买入, GOOGL, 176315.04, 882, Alphabet (Google)
20490921, 买入, META, 176315.04, 882, Meta Platforms
20490921, 买入, AAPL, 176315.04, 882, Apple
20490921, 入金, CASH, 979528.03, , Monthly surplus
20491021, 入金, CASH, 981943.81, , Monthly surplus
20491121, 入金, CASH, 984365.54, , Monthly surplus
20491221, 买入, VT, 177622.79, 888, Vanguard Total World Stock ETF
20491221, 买入, ANT, 177622.79, 888, Anthropic
20491221, 买入, GOOGL, 177622.79, 888, Alphabet (Google)
20491221, 买入, META, 177622.79, 888, Meta Platforms
20491221, 买入, AAPL, 177622.79, 888, Apple
20491221, 入金, CASH, 986793.26, , Monthly surplus
20500121, 入金, CASH, 989226.95, , Monthly surplus
20500221, 入金, CASH, 991666.65, , Monthly surplus
20500321, 买入, VT, 178940.23, 895, Vanguard Total World Stock ETF
20500321, 买入, ANT, 178940.23, 895, Anthropic
20500321, 买入, GOOGL, 178940.23, 895, Alphabet (Google)
20500321, 买入, META, 178940.23, 895, Meta Platforms
20500321, 买入, AAPL, 178940.23, 895, Apple
20500321, 入金, CASH, 994112.37, , Monthly surplus
20500421, 入金, CASH, 996564.12, , Monthly surplus
20500521, 入金, CASH, 999021.92, , Monthly surplus
20500621, 买入, VT, 180267.44, 901, Vanguard Total World Stock ETF
20500621, 买入, ANT, 180267.44, 901, Anthropic
20500621, 买入, GOOGL, 180267.44, 901, Alphabet (Google)
20500621, 买入, META, 180267.44, 901, Meta Platforms
20500621, 买入, AAPL, 180267.44, 901, Apple
20500621, 入金, CASH, 1001485.77, , Monthly surplus
20500721, 入金, CASH, 1003955.71, , Monthly surplus
20500821, 入金, CASH, 1006431.73, , Monthly surplus
20500921, 买入, VT, 181604.50, 908, Vanguard Total World Stock ETF
20500921, 买入, ANT, 181604.50, 908, Anthropic
20500921, 买入, GOOGL, 181604.50, 908, Alphabet (Google)
20500921, 买入, META, 181604.50, 908, Meta Platforms
20500921, 买入, AAPL, 181604.50, 908, Apple
20500921, 入金, CASH, 1008913.87, , Monthly surplus
20501021, 入金, CASH, 1011402.12, , Monthly surplus
20501121, 入金, CASH, 1013896.51, , Monthly surplus
20501221, 买入, VT, 182951.47, 915, Vanguard Total World Stock ETF
20501221, 买入, ANT, 182951.47, 915, Anthropic
20501221, 买入, GOOGL, 182951.47, 915, Alphabet (Google)
20501221, 买入, META, 182951.47, 915, Meta Platforms
20501221, 买入, AAPL, 182951.47, 915, Apple
20501221, 入金, CASH, 1016397.05, , Monthly surplus
20510121, 入金, CASH, 1018903.76, , Monthly surplus
20510221, 入金, CASH, 1021416.65, , Monthly surplus
20510321, 买入, VT, 184308.43, 922, Vanguard Total World Stock ETF
20510321, 买入, ANT, 184308.43, 922, Anthropic
20510321, 买入, GOOGL, 184308.43, 922, Alphabet (Google)
20510321, 买入, META, 184308.43, 922, Meta Platforms
20510321, 买入, AAPL, 184308.43, 922, Apple
20510321, 入金, CASH, 1023935.74, , Monthly surplus
20510421, 入金, CASH, 1026461.04, , Monthly surplus
20510521, 入金, CASH, 1028992.57, , Monthly surplus
20510621, 买入, VT, 185675.46, 928, Vanguard Total World Stock ETF
20510621, 买入, ANT, 185675.46, 928, Anthropic
20510621, 买入, GOOGL, 185675.46, 928, Alphabet (Google)
20510621, 买入, META, 185675.46, 928, Meta Platforms
20510621, 买入, AAPL, 185675.46, 928, Apple
20510621, 入金, CASH, 1031530.35, , Monthly surplus
20510721, 入金, CASH, 1034074.38, , Monthly surplus
20510821, 入金, CASH, 1036624.69, , Monthly surplus
20510921, 买入, VT, 187052.63, 935, Vanguard Total World Stock ETF
20510921, 买入, ANT, 187052.63, 935, Anthropic
20510921, 买入, GOOGL, 187052.63, 935, Alphabet (Google)
20510921, 买入, META, 187052.63, 935, Meta Platforms
20510921, 买入, AAPL, 187052.63, 935, Apple
20510921, 入金, CASH, 1039181.28, , Monthly surplus
20511021, 入金, CASH, 1041744.18, , Monthly surplus
20511121, 入金, CASH, 1044313.41, , Monthly surplus
20511221, 买入, VT, 188440.01, 942, Vanguard Total World Stock ETF
20511221, 买入, ANT, 188440.01, 942, Anthropic
20511221, 买入, GOOGL, 188440.01, 942, Alphabet (Google)
20511221, 买入, META, 188440.01, 942, Meta Platforms
20511221, 买入, AAPL, 188440.01, 942, Apple
20511221, 入金, CASH, 1046888.96, , Monthly surplus
20520121, 入金, CASH, 1049470.88, , Monthly surplus
20520221, 入金, CASH, 1052059.15, , Monthly surplus
20520321, 买入, VT, 189837.69, 949, Vanguard Total World Stock ETF
20520321, 买入, ANT, 189837.69, 949, Anthropic
20520321, 买入, GOOGL, 189837.69, 949, Alphabet (Google)
20520321, 买入, META, 189837.69, 949, Meta Platforms
20520321, 买入, AAPL, 189837.69, 949, Apple
20520321, 入金, CASH, 1054653.82, , Monthly surplus
20520421, 入金, CASH, 1057254.88, , Monthly surplus
20520521, 入金, CASH, 1059862.35, , Monthly surplus
20520621, 买入, VT, 191245.73, 956, Vanguard Total World Stock ETF
20520621, 买入, ANT, 191245.73, 956, Anthropic
20520621, 买入, GOOGL, 191245.73, 956, Alphabet (Google)
20520621, 买入, META, 191245.73, 956, Meta Platforms
20520621, 买入, AAPL, 191245.73, 956, Apple
20520621, 入金, CASH, 1062476.26, , Monthly surplus
20520721, 入金, CASH, 1065096.61, , Monthly surplus
20520821, 入金, CASH, 1067723.43, , Monthly surplus
20520921, 买入, VT, 192664.21, 963, Vanguard Total World Stock ETF
20520921, 买入, ANT, 192664.21, 963, Anthropic
20520921, 买入, GOOGL, 192664.21, 963, Alphabet (Google)
20520921, 买入, META, 192664.21, 963, Meta Platforms
20520921, 买入, AAPL, 192664.21, 963, Apple
20520921, 入金, CASH, 1070356.72, , Monthly surplus
20521021, 入金, CASH, 1072996.51, , Monthly surplus
20521121, 入金, CASH, 1075642.81, , Monthly surplus
20521221, 买入, VT, 194093.21, 970, Vanguard Total World Stock ETF
20521221, 买入, ANT, 194093.21, 970, Anthropic
20521221, 买入, GOOGL, 194093.21, 970, Alphabet (Google)
20521221, 买入, META, 194093.21, 970, Meta Platforms
20521221, 买入, AAPL, 194093.21, 970, Apple
20521221, 入金, CASH, 1078295.63, , Monthly surplus
20530121, 入金, CASH, 1080955.00, , Monthly surplus
20530221, 入金, CASH, 1083620.93, , Monthly surplus
20530321, 买入, VT, 195532.82, 978, Vanguard Total World Stock ETF
20530321, 买入, ANT, 195532.82, 978, Anthropic
20530321, 买入, GOOGL, 195532.82, 978, Alphabet (Google)
20530321, 买入, META, 195532.82, 978, Meta Platforms
20530321, 买入, AAPL, 195532.82, 978, Apple
20530321, 入金, CASH, 1086293.43, , Monthly surplus
20530421, 入金, CASH, 1088972.52, , Monthly surplus
20530521, 入金, CASH, 1091658.22, , Monthly surplus
20530621, 买入, VT, 196983.10, 985, Vanguard Total World Stock ETF
20530621, 买入, ANT, 196983.10, 985, Anthropic
20530621, 买入, GOOGL, 196983.10, 985, Alphabet (Google)
20530621, 买入, META, 196983.10, 985, Meta Platforms
20530621, 买入, AAPL, 196983.10, 985, Apple
20530621, 入金, CASH, 1094350.55, , Monthly surplus
20530721, 入金, CASH, 1097049.51, , Monthly surplus
20530821, 入金, CASH, 1099755.13, , Monthly surplus
20530921, 买入, VT, 198444.14, 992, Vanguard Total World Stock ETF
20530921, 买入, ANT, 198444.14, 992, Anthropic
20530921, 买入, GOOGL, 198444.14, 992, Alphabet (Google)
20530921, 买入, META, 198444.14, 992, Meta Platforms
20530921, 买入, AAPL, 198444.14, 992, Apple
20530921, 入金, CASH, 1102467.42, , Monthly surplus
20531021, 入金, CASH, 1105186.40, , Monthly surplus
20531121, 入金, CASH, 1107912.09, , Monthly surplus
20531221, 买入, VT, 199916.01, 1000, Vanguard Total World Stock ETF
20531221, 买入, ANT, 199916.01, 1000, Anthropic
20531221, 买入, GOOGL, 199916.01, 1000, Alphabet (Google)
20531221, 买入, META, 199916.01, 1000, Meta Platforms
20531221, 买入, AAPL, 199916.01, 1000, Apple
20531221, 入金, CASH, 1110644.50, , Monthly surplus
20540121, 入金, CASH, 1113383.65, , Monthly surplus
20540221, 入金, CASH, 1116129.56, , Monthly surplus
20540321, 买入, VT, 201398.80, 1007, Vanguard Total World Stock ETF
20540321, 买入, ANT, 201398.80, 1007, Anthropic
20540321, 买入, GOOGL, 201398.80, 1007, Alphabet (Google)
20540321, 买入, META, 201398.80, 1007, Meta Platforms
20540321, 买入, AAPL, 201398.80, 1007, Apple
20540321, 入金, CASH, 1118882.23, , Monthly surplus
20540421, 入金, CASH, 1121641.70, , Monthly surplus
20540521, 入金, CASH, 1124407.97, , Monthly surplus
20540621, 买入, VT, 202892.59, 1014, Vanguard Total World Stock ETF
20540621, 买入, ANT, 202892.59, 1014, Anthropic
20540621, 买入, GOOGL, 202892.59, 1014, Alphabet (Google)
20540621, 买入, META, 202892.59, 1014, Meta Platforms
20540621, 买入, AAPL, 202892.59, 1014, Apple
20540621, 入金, CASH, 1127181.06, , Monthly surplus
20540721, 入金, CASH, 1129961.00, , Monthly surplus
20540821, 入金, CASH, 1132747.78, , Monthly surplus
20540921, 买入, VT, 204397.46, 1022, Vanguard Total World Stock ETF
20540921, 买入, ANT, 204397.46, 1022, Anthropic
20540921, 买入, GOOGL, 204397.46, 1022, Alphabet (Google)
20540921, 买入, META, 204397.46, 1022, Meta Platforms
20540921, 买入, AAPL, 204397.46, 1022, Apple
20540921, 入金, CASH, 1135541.45, , Monthly surplus
20541021, 入金, CASH, 1138342.00, , Monthly surplus
20541121, 入金, CASH, 1141149.46, , Monthly surplus
20541221, 买入, VT, 205913.49, 1030, Vanguard Total World Stock ETF
20541221, 买入, ANT, 205913.49, 1030, Anthropic
20541221, 买入, GOOGL, 205913.49, 1030, Alphabet (Google)
20541221, 买入, META, 205913.49, 1030, Meta Platforms
20541221, 买入, AAPL, 205913.49, 1030, Apple
20541221, 入金, CASH, 1143963.84, , Monthly surplus
20550121, 入金, CASH, 1146785.16, , Monthly surplus
20550221, 入金, CASH, 1149613.44, , Monthly surplus
20550321, 买入, VT, 207440.77, 1037, Vanguard Total World Stock ETF
20550321, 买入, ANT, 207440.77, 1037, Anthropic
20550321, 买入, GOOGL, 207440.77, 1037, Alphabet (Google)
20550321, 买入, META, 207440.77, 1037, Meta Platforms
20550321, 买入, AAPL, 207440.77, 1037, Apple
20550321, 入金, CASH, 1152448.70, , Monthly surplus
20550421, 入金, CASH, 1155290.95, , Monthly surplus
20550521, 入金, CASH, 1158140.21, , Monthly surplus
20550621, 买入, VT, 208979.37, 1045, Vanguard Total World Stock ETF
20550621, 买入, ANT, 208979.37, 1045, Anthropic
20550621, 买入, GOOGL, 208979.37, 1045, Alphabet (Google)
20550621, 买入, META, 208979.37, 1045, Meta Platforms
20550621, 买入, AAPL, 208979.37, 1045, Apple
20550621, 入金, CASH, 1160996.49, , Monthly surplus
20550721, 入金, CASH, 1163859.83, , Monthly surplus
20550821, 入金, CASH, 1166730.22, , Monthly surplus
20550921, 买入, VT, 210529.38, 1053, Vanguard Total World Stock ETF
20550921, 买入, ANT, 210529.38, 1053, Anthropic
20550921, 买入, GOOGL, 210529.38, 1053, Alphabet (Google)
20550921, 买入, META, 210529.38, 1053, Meta Platforms
20550921, 买入, AAPL, 210529.38, 1053, Apple
20550921, 入金, CASH, 1169607.69, , Monthly surplus
20551021, 入金, CASH, 1172492.26, , Monthly surplus
20551121, 入金, CASH, 1175383.94, , Monthly surplus
20551221, 买入, VT, 212090.90, 1060, Vanguard Total World Stock ETF
20551221, 买入, ANT, 212090.90, 1060, Anthropic
20551221, 买入, GOOGL, 212090.90, 1060, Alphabet (Google)
20551221, 买入, META, 212090.90, 1060, Meta Platforms
20551221, 买入, AAPL, 212090.90, 1060, Apple
20551221, 入金, CASH, 1178282.75, , Monthly surplus
20560121, 入金, CASH, 1181188.72, , Monthly surplus
20560221, 入金, CASH, 1184101.85, , Monthly surplus
20560321, 买入, VT, 213663.99, 1068, Vanguard Total World Stock ETF
20560321, 买入, ANT, 213663.99, 1068, Anthropic
20560321, 买入, GOOGL, 213663.99, 1068, Alphabet (Google)
20560321, 买入, META, 213663.99, 1068, Meta Platforms
20560321, 买入, AAPL, 213663.99, 1068, Apple
20560321, 入金, CASH, 1187022.16, , Monthly surplus
20560421, 入金, CASH, 1189949.68, , Monthly surplus
20560521, 入金, CASH, 1192884.41, , Monthly surplus
20560621, 买入, VT, 215248.75, 1076, Vanguard Total World Stock ETF
20560621, 买入, ANT, 215248.75, 1076, Anthropic
20560621, 买入, GOOGL, 215248.75, 1076, Alphabet (Google)
20560621, 买入, META, 215248.75, 1076, Meta Platforms
20560621, 买入, AAPL, 215248.75, 1076, Apple
20560621, 入金, CASH, 1195826.39, , Monthly surplus
20560721, 入金, CASH, 1198775.62, , Monthly surplus
20560821, 入金, CASH, 1201732.12, , Monthly surplus
20560921, 买入, VT, 216845.27, 1084, Vanguard Total World Stock ETF
20560921, 买入, ANT, 216845.27, 1084, Anthropic
20560921, 买入, GOOGL, 216845.27, 1084, Alphabet (Google)
20560921, 买入, META, 216845.27, 1084, Meta Platforms
20560921, 买入, AAPL, 216845.27, 1084, Apple
20560921, 入金, CASH, 1204695.92, , Monthly surplus
20561021, 入金, CASH, 1207667.02, , Monthly surplus
20561121, 入金, CASH, 1210645.46, , Monthly surplus
20561221, 买入, VT, 218453.62, 1092, Vanguard Total World Stock ETF
20561221, 买入, ANT, 218453.62, 1092, Anthropic
20561221, 买入, GOOGL, 218453.62, 1092, Alphabet (Google)
20561221, 买入, META, 218453.62, 1092, Meta Platforms
20561221, 买入, AAPL, 218453.62, 1092, Apple
20561221, 入金, CASH, 1213631.24, , Monthly surplus
20570121, 入金, CASH, 1216624.38, , Monthly surplus
20570221, 入金, CASH, 1219624.90, , Monthly surplus
20570321, 买入, VT, 220073.91, 1100, Vanguard Total World Stock ETF
20570321, 买入, ANT, 220073.91, 1100, Anthropic
20570321, 买入, GOOGL, 220073.91, 1100, Alphabet (Google)
20570321, 买入, META, 220073.91, 1100, Meta Platforms
20570321, 买入, AAPL, 220073.91, 1100, Apple
20570321, 入金, CASH, 1222632.83, , Monthly surplus
20570421, 入金, CASH, 1225648.17, , Monthly surplus
20570521, 入金, CASH, 1228670.95, , Monthly surplus
20570621, 买入, VT, 221706.21, 1109, Vanguard Total World Stock ETF
20570621, 买入, ANT, 221706.21, 1109, Anthropic
20570621, 买入, GOOGL, 221706.21, 1109, Alphabet (Google)
20570621, 买入, META, 221706.21, 1109, Meta Platforms
20570621, 买入, AAPL, 221706.21, 1109, Apple
20570621, 入金, CASH, 1231701.18, , Monthly surplus
20570721, 入金, CASH, 1234738.89, , Monthly surplus
20570821, 入金, CASH, 1237784.09, , Monthly surplus
20570921, 买入, VT, 223350.62, 1117, Vanguard Total World Stock ETF
20570921, 买入, ANT, 223350.62, 1117, Anthropic
20570921, 买入, GOOGL, 223350.62, 1117, Alphabet (Google)
20570921, 买入, META, 223350.62, 1117, Meta Platforms
20570921, 买入, AAPL, 223350.62, 1117, Apple
20570921, 入金, CASH, 1240836.80, , Monthly surplus
20571021, 入金, CASH, 1243897.04, , Monthly surplus
20571121, 入金, CASH, 1246964.82, , Monthly surplus
20571221, 买入, VT, 225007.23, 1125, Vanguard Total World Stock ETF
20571221, 买入, ANT, 225007.23, 1125, Anthropic
20571221, 买入, GOOGL, 225007.23, 1125, Alphabet (Google)
20571221, 买入, META, 225007.23, 1125, Meta Platforms
20571221, 买入, AAPL, 225007.23, 1125, Apple
20571221, 入金, CASH, 1250040.17, , Monthly surplus
20580121, 入金, CASH, 1253123.11, , Monthly surplus
20580221, 入金, CASH, 1256213.65, , Monthly surplus
20580321, 买入, VT, 226676.13, 1133, Vanguard Total World Stock ETF
20580321, 买入, ANT, 226676.13, 1133, Anthropic
20580321, 买入, GOOGL, 226676.13, 1133, Alphabet (Google)
20580321, 买入, META, 226676.13, 1133, Meta Platforms
20580321, 买入, AAPL, 226676.13, 1133, Apple
20580321, 入金, CASH, 1259311.81, , Monthly surplus
20580421, 入金, CASH, 1262417.61, , Monthly surplus
20580521, 入金, CASH, 1265531.08, , Monthly surplus
20580621, 买入, VT, 228357.40, 1142, Vanguard Total World Stock ETF
20580621, 买入, ANT, 228357.40, 1142, Anthropic
20580621, 买入, GOOGL, 228357.40, 1142, Alphabet (Google)
20580621, 买入, META, 228357.40, 1142, Meta Platforms
20580621, 买入, AAPL, 228357.40, 1142, Apple
20580621, 入金, CASH, 1268652.22, , Monthly surplus
20580721, 入金, CASH, 1271781.06, , Monthly surplus
20580821, 入金, CASH, 1274917.61, , Monthly surplus
20580921, 买入, VT, 230051.14, 1150, Vanguard Total World Stock ETF
20580921, 买入, ANT, 230051.14, 1150, Anthropic
20580921, 买入, GOOGL, 230051.14, 1150, Alphabet (Google)
20580921, 买入, META, 230051.14, 1150, Meta Platforms
20580921, 买入, AAPL, 230051.14, 1150, Apple
20580921, 入金, CASH, 1278061.90, , Monthly surplus
20581021, 入金, CASH, 1281213.95, , Monthly surplus
20581121, 入金, CASH, 1284373.77, , Monthly surplus
20581221, 买入, VT, 231757.45, 1159, Vanguard Total World Stock ETF
20581221, 买入, ANT, 231757.45, 1159, Anthropic
20581221, 买入, GOOGL, 231757.45, 1159, Alphabet (Google)
20581221, 买入, META, 231757.45, 1159, Meta Platforms
20581221, 买入, AAPL, 231757.45, 1159, Apple
20581221, 入金, CASH, 1287541.38, , Monthly surplus
20590121, 入金, CASH, 1290716.80, , Monthly surplus
20590221, 入金, CASH, 1293900.06, , Monthly surplus
20590321, 买入, VT, 233476.41, 1167, Vanguard Total World Stock ETF
20590321, 买入, ANT, 233476.41, 1167, Anthropic
20590321, 买入, GOOGL, 233476.41, 1167, Alphabet (Google)
20590321, 买入, META, 233476.41, 1167, Meta Platforms
20590321, 买入, AAPL, 233476.41, 1167, Apple
20590321, 入金, CASH, 1297091.16, , Monthly surplus
20590421, 入金, CASH, 1300290.14, , Monthly surplus
20590521, 入金, CASH, 1303497.01, , Monthly surplus
20590621, 买入, VT, 235208.12, 1176, Vanguard Total World Stock ETF
20590621, 买入, ANT, 235208.12, 1176, Anthropic
20590621, 买入, GOOGL, 235208.12, 1176, Alphabet (Google)
20590621, 买入, META, 235208.12, 1176, Meta Platforms
20590621, 买入, AAPL, 235208.12, 1176, Apple
20590621, 入金, CASH, 1306711.78, , Monthly surplus
20590721, 入金, CASH, 1309934.49, , Monthly surplus
20590821, 入金, CASH, 1313165.14, , Monthly surplus
20590921, 买入, VT, 236952.68, 1185, Vanguard Total World Stock ETF
20590921, 买入, ANT, 236952.68, 1185, Anthropic
20590921, 买入, GOOGL, 236952.68, 1185, Alphabet (Google)
20590921, 买入, META, 236952.68, 1185, Meta Platforms
20590921, 买入, AAPL, 236952.68, 1185, Apple
20590921, 入金, CASH, 1316403.76, , Monthly surplus
20591021, 入金, CASH, 1319650.36, , Monthly surplus
20591121, 入金, CASH, 1322904.98, , Monthly surplus
20591221, 买入, VT, 238710.17, 1194, Vanguard Total World Stock ETF
20591221, 买入, ANT, 238710.17, 1194, Anthropic
20591221, 买入, GOOGL, 238710.17, 1194, Alphabet (Google)
20591221, 买入, META, 238710.17, 1194, Meta Platforms
20591221, 买入, AAPL, 238710.17, 1194, Apple
20591221, 入金, CASH, 1326167.62, , Monthly surplus
20600121, 入金, CASH, 1329438.31, , Monthly surplus
20600221, 入金, CASH, 1332717.06, , Monthly surplus
20600321, 买入, VT, 240480.70, 1202, Vanguard Total World Stock ETF
20600321, 买入, ANT, 240480.70, 1202, Anthropic
20600321, 买入, GOOGL, 240480.70, 1202, Alphabet (Google)
20600321, 买入, META, 240480.70, 1202, Meta Platforms
20600321, 买入, AAPL, 240480.70, 1202, Apple
20600321, 入金, CASH, 1336003.90, , Monthly surplus
20600421, 入金, CASH, 1339298.85, , Monthly surplus
20600521, 入金, CASH, 1342601.92, , Monthly surplus
20600621, 买入, VT, 242264.36, 1211, Vanguard Total World Stock ETF
20600621, 买入, ANT, 242264.36, 1211, Anthropic
20600621, 买入, GOOGL, 242264.36, 1211, Alphabet (Google)
20600621, 买入, META, 242264.36, 1211, Meta Platforms
20600621, 买入, AAPL, 242264.36, 1211, Apple
20600621, 入金, CASH, 1345913.14, , Monthly surplus
20600721, 入金, CASH, 1349232.52, , Monthly surplus
20600821, 入金, CASH, 1352560.09, , Monthly surplus
20600921, 买入, VT, 244061.26, 1220, Vanguard Total World Stock ETF
20600921, 买入, ANT, 244061.26, 1220, Anthropic
20600921, 买入, GOOGL, 244061.26, 1220, Alphabet (Google)
20600921, 买入, META, 244061.26, 1220, Meta Platforms
20600921, 买入, AAPL, 244061.26, 1220, Apple
20600921, 入金, CASH, 1355895.87, , Monthly surplus
20601021, 入金, CASH, 1359239.88, , Monthly surplus
20601121, 入金, CASH, 1362592.13, , Monthly surplus
20601221, 买入, VT, 245871.48, 1229, Vanguard Total World Stock ETF
20601221, 买入, ANT, 245871.48, 1229, Anthropic
20601221, 买入, GOOGL, 245871.48, 1229, Alphabet (Google)
20601221, 买入, META, 245871.48, 1229, Meta Platforms
20601221, 买入, AAPL, 245871.48, 1229, Apple
20601221, 入金, CASH, 1365952.65, , Monthly surplus
20610121, 入金, CASH, 1369321.46, , Monthly surplus
20610221, 入金, CASH, 1372698.57, , Monthly surplus
20610321, 买入, VT, 247695.12, 1238, Vanguard Total World Stock ETF
20610321, 买入, ANT, 247695.12, 1238, Anthropic
20610321, 买入, GOOGL, 247695.12, 1238, Alphabet (Google)
20610321, 买入, META, 247695.12, 1238, Meta Platforms
20610321, 买入, AAPL, 247695.12, 1238, Apple
20610321, 入金, CASH, 1376084.02, , Monthly surplus
20610421, 入金, CASH, 1379477.81, , Monthly surplus
20610521, 入金, CASH, 1382879.98, , Monthly surplus
20610621, 买入, VT, 249532.30, 1248, Vanguard Total World Stock ETF
20610621, 买入, ANT, 249532.30, 1248, Anthropic
20610621, 买入, GOOGL, 249532.30, 1248, Alphabet (Google)
20610621, 买入, META, 249532.30, 1248, Meta Platforms
20610621, 买入, AAPL, 249532.30, 1248, Apple
20610621, 入金, CASH, 1386290.53, , Monthly surplus
20610721, 入金, CASH, 1389709.50, , Monthly surplus
20610821, 入金, CASH, 1393136.90, , Monthly surplus
20610921, 买入, VT, 251383.09, 1257, Vanguard Total World Stock ETF
20610921, 买入, ANT, 251383.09, 1257, Anthropic
20610921, 买入, GOOGL, 251383.09, 1257, Alphabet (Google)
20610921, 买入, META, 251383.09, 1257, Meta Platforms
20610921, 买入, AAPL, 251383.09, 1257, Apple
20610921, 入金, CASH, 1396572.75, , Monthly surplus
20611021, 入金, CASH, 1400017.07, , Monthly surplus
20611121, 入金, CASH, 1403469.89, , Monthly surplus
20611221, 买入, VT, 253247.62, 1266, Vanguard Total World Stock ETF
20611221, 买入, ANT, 253247.62, 1266, Anthropic
20611221, 买入, GOOGL, 253247.62, 1266, Alphabet (Google)
20611221, 买入, META, 253247.62, 1266, Meta Platforms
20611221, 买入, AAPL, 253247.62, 1266, Apple
20611221, 入金, CASH, 1406931.23, , Monthly surplus
20620121, 入金, CASH, 1410401.10, , Monthly surplus
20620221, 入金, CASH, 1413879.53, , Monthly surplus
20620321, 买入, VT, 255125.98, 1276, Vanguard Total World Stock ETF
20620321, 买入, ANT, 255125.98, 1276, Anthropic
20620321, 买入, GOOGL, 255125.98, 1276, Alphabet (Google)
20620321, 买入, META, 255125.98, 1276, Meta Platforms
20620321, 买入, AAPL, 255125.98, 1276, Apple
20620321, 入金, CASH, 1417366.54, , Monthly surplus
20620421, 入金, CASH, 1420862.15, , Monthly surplus
20620521, 入金, CASH, 1424366.37, , Monthly surplus
20620621, 买入, VT, 257018.26, 1285, Vanguard Total World Stock ETF
20620621, 买入, ANT, 257018.26, 1285, Anthropic
20620621, 买入, GOOGL, 257018.26, 1285, Alphabet (Google)
20620621, 买入, META, 257018.26, 1285, Meta Platforms
20620621, 买入, AAPL, 257018.26, 1285, Apple
20620621, 入金, CASH, 1427879.25, , Monthly surplus
20620721, 入金, CASH, 1431400.78, , Monthly surplus
20620821, 入金, CASH, 1434931.00, , Monthly surplus
20620921, 买入, VT, 258924.59, 1295, Vanguard Total World Stock ETF
20620921, 买入, ANT, 258924.59, 1295, Anthropic
20620921, 买入, GOOGL, 258924.59, 1295, Alphabet (Google)
20620921, 买入, META, 258924.59, 1295, Meta Platforms
20620921, 买入, AAPL, 258924.59, 1295, Apple
20620921, 入金, CASH, 1438469.93, , Monthly surplus
20621021, 入金, CASH, 1442017.58, , Monthly surplus
20621121, 入金, CASH, 1445573.99, , Monthly surplus
20621221, 买入, VT, 260845.05, 1304, Vanguard Total World Stock ETF
20621221, 买入, ANT, 260845.05, 1304, Anthropic
20621221, 买入, GOOGL, 260845.05, 1304, Alphabet (Google)
20621221, 买入, META, 260845.05, 1304, Meta Platforms
20621221, 买入, AAPL, 260845.05, 1304, Apple
20621221, 入金, CASH, 1449139.16, , Monthly surplus
20630121, 入金, CASH, 1452713.13, , Monthly surplus
20630221, 入金, CASH, 1456295.91, , Monthly surplus
20630321, 买入, VT, 262779.76, 1314, Vanguard Total World Stock ETF
20630321, 买入, ANT, 262779.76, 1314, Anthropic
20630321, 买入, GOOGL, 262779.76, 1314, Alphabet (Google)
20630321, 买入, META, 262779.76, 1314, Meta Platforms
20630321, 买入, AAPL, 262779.76, 1314, Apple
20630321, 入金, CASH, 1459887.53, , Monthly surplus
20630421, 入金, CASH, 1463488.01, , Monthly surplus
20630521, 入金, CASH, 1467097.37, , Monthly surplus
20630621, 买入, VT, 264728.81, 1324, Vanguard Total World Stock ETF
20630621, 买入, ANT, 264728.81, 1324, Anthropic
20630621, 买入, GOOGL, 264728.81, 1324, Alphabet (Google)
20630621, 买入, META, 264728.81, 1324, Meta Platforms
20630621, 买入, AAPL, 264728.81, 1324, Apple
20630621, 入金, CASH, 1470715.62, , Monthly surplus
20630721, 入金, CASH, 1474342.81, , Monthly surplus
20630821, 入金, CASH, 1477978.93, , Monthly surplus
20630921, 买入, VT, 266692.32, 1333, Vanguard Total World Stock ETF
20630921, 买入, ANT, 266692.32, 1333, Anthropic
20630921, 买入, GOOGL, 266692.32, 1333, Alphabet (Google)
20630921, 买入, META, 266692.32, 1333, Meta Platforms
20630921, 买入, AAPL, 266692.32, 1333, Apple
20630921, 入金, CASH, 1481624.03, , Monthly surplus
20631021, 入金, CASH, 1485278.11, , Monthly surplus
20631121, 入金, CASH, 1488941.21, , Monthly surplus
20631221, 买入, VT, 268670.40, 1343, Vanguard Total World Stock ETF
20631221, 买入, ANT, 268670.40, 1343, Anthropic
20631221, 买入, GOOGL, 268670.40, 1343, Alphabet (Google)
20631221, 买入, META, 268670.40, 1343, Meta Platforms
20631221, 买入, AAPL, 268670.40, 1343, Apple
20631221, 入金, CASH, 1492613.34, , Monthly surplus
20640121, 入金, CASH, 1496294.53, , Monthly surplus
20640221, 入金, CASH, 1499984.79, , Monthly surplus
20640321, 买入, VT, 270663.15, 1353, Vanguard Total World Stock ETF
20640321, 买入, ANT, 270663.15, 1353, Anthropic
20640321, 买入, GOOGL, 270663.15, 1353, Alphabet (Google)
20640321, 买入, META, 270663.15, 1353, Meta Platforms
20640321, 买入, AAPL, 270663.15, 1353, Apple
20640321, 入金, CASH, 1503684.16, , Monthly surplus
20640421, 入金, CASH, 1507392.65, , Monthly surplus
20640521, 入金, CASH, 1511110.29, , Monthly surplus
20640621, 买入, VT, 272670.68, 1363, Vanguard Total World Stock ETF
20640621, 买入, ANT, 272670.68, 1363, Anthropic
20640621, 买入, GOOGL, 272670.68, 1363, Alphabet (Google)
20640621, 买入, META, 272670.68, 1363, Meta Platforms
20640621, 买入, AAPL, 272670.68, 1363, Apple
20640621, 入金, CASH, 1514837.09, , Monthly surplus
20640721, 入金, CASH, 1518573.09, , Monthly surplus
20640821, 入金, CASH, 1522318.30, , Monthly surplus
20640921, 买入, VT, 274693.09, 1373, Vanguard Total World Stock ETF
20640921, 买入, ANT, 274693.09, 1373, Anthropic
20640921, 买入, GOOGL, 274693.09, 1373, Alphabet (Google)
20640921, 买入, META, 274693.09, 1373, Meta Platforms
20640921, 买入, AAPL, 274693.09, 1373, Apple
20640921, 入金, CASH, 1526072.75, , Monthly surplus
20641021, 入金, CASH, 1529836.46, , Monthly surplus
20641121, 入金, CASH, 1533609.44, , Monthly surplus
20641221, 买入, VT, 276730.51, 1384, Vanguard Total World Stock ETF
20641221, 买入, ANT, 276730.51, 1384, Anthropic
20641221, 买入, GOOGL, 276730.51, 1384, Alphabet (Google)
20641221, 买入, META, 276730.51, 1384, Meta Platforms
20641221, 买入, AAPL, 276730.51, 1384, Apple
20641221, 入金, CASH, 1537391.74, , Monthly surplus
20650121, 入金, CASH, 1541183.36, , Monthly surplus
20650221, 入金, CASH, 1544984.34, , Monthly surplus
20650321, 买入, VT, 278783.04, 1394, Vanguard Total World Stock ETF
20650321, 买入, ANT, 278783.04, 1394, Anthropic
20650321, 买入, GOOGL, 278783.04, 1394, Alphabet (Google)
20650321, 买入, META, 278783.04, 1394, Meta Platforms
20650321, 买入, AAPL, 278783.04, 1394, Apple
20650321, 入金, CASH, 1548794.68, , Monthly surplus
20650421, 入金, CASH, 1552614.43, , Monthly surplus
20650521, 入金, CASH, 1556443.60, , Monthly surplus
20650621, 买入, VT, 280850.80, 1404, Vanguard Total World Stock ETF
20650621, 买入, ANT, 280850.80, 1404, Anthropic
20650621, 买入, GOOGL, 280850.80, 1404, Alphabet (Google)
20650621, 买入, META, 280850.80, 1404, Meta Platforms
20650621, 买入, AAPL, 280850.80, 1404, Apple
20650621, 入金, CASH, 1560282.21, , Monthly surplus
20650721, 入金, CASH, 1564130.28, , Monthly surplus
20650821, 入金, CASH, 1567987.85, , Monthly surplus
20650921, 买入, VT, 282933.89, 1415, Vanguard Total World Stock ETF
20650921, 买入, ANT, 282933.89, 1415, Anthropic
20650921, 买入, GOOGL, 282933.89, 1415, Alphabet (Google)
20650921, 买入, META, 282933.89, 1415, Meta Platforms
20650921, 买入, AAPL, 282933.89, 1415, Apple
20650921, 入金, CASH, 1571854.93, , Monthly surplus
20651021, 入金, CASH, 1575731.55, , Monthly surplus
20651121, 入金, CASH, 1579617.73, , Monthly surplus
20651221, 买入, VT, 285032.43, 1425, Vanguard Total World Stock ETF
20651221, 买入, ANT, 285032.43, 1425, Anthropic
20651221, 买入, GOOGL, 285032.43, 1425, Alphabet (Google)
20651221, 买入, META, 285032.43, 1425, Meta Platforms
20651221, 买入, AAPL, 285032.43, 1425, Apple
20651221, 入金, CASH, 1583513.49, , Monthly surplus
20660121, 入金, CASH, 1587418.86, , Monthly surplus
20660221, 入金, CASH, 1591333.87, , Monthly surplus
20660321, 买入, VT, 287146.53, 1436, Vanguard Total World Stock ETF
20660321, 买入, ANT, 287146.53, 1436, Anthropic
20660321, 买入, GOOGL, 287146.53, 1436, Alphabet (Google)
20660321, 买入, META, 287146.53, 1436, Meta Platforms
20660321, 买入, AAPL, 287146.53, 1436, Apple
20660321, 入金, CASH, 1595258.52, , Monthly surplus
20660421, 入金, CASH, 1599192.86, , Monthly surplus
20660521, 入金, CASH, 1603136.90, , Monthly surplus
20660621, 买入, VT, 289276.32, 1446, Vanguard Total World Stock ETF
20660621, 买入, ANT, 289276.32, 1446, Anthropic
20660621, 买入, GOOGL, 289276.32, 1446, Alphabet (Google)
20660621, 买入, META, 289276.32, 1446, Meta Platforms
20660621, 买入, AAPL, 289276.32, 1446, Apple
20660621, 入金, CASH, 1607090.67, , Monthly surplus
20660721, 入金, CASH, 1611054.19, , Monthly surplus
20660821, 入金, CASH, 1615027.48, , Monthly surplus
20660921, 买入, VT, 291421.90, 1457, Vanguard Total World Stock ETF
20660921, 买入, ANT, 291421.90, 1457, Anthropic
20660921, 买入, GOOGL, 291421.90, 1457, Alphabet (Google)
20660921, 买入, META, 291421.90, 1457, Meta Platforms
20660921, 买入, AAPL, 291421.90, 1457, Apple
20660921, 入金, CASH, 1619010.58, , Monthly surplus
20661021, 入金, CASH, 1623003.50, , Monthly surplus
20661121, 入金, CASH, 1627006.26, , Monthly surplus
20661221, 买入, VT, 293583.40, 1468, Vanguard Total World Stock ETF
20661221, 买入, ANT, 293583.40, 1468, Anthropic
20661221, 买入, GOOGL, 293583.40, 1468, Alphabet (Google)
20661221, 买入, META, 293583.40, 1468, Meta Platforms
20661221, 买入, AAPL, 293583.40, 1468, Apple
20661221, 入金, CASH, 1631018.90, , Monthly surplus
20670121, 入金, CASH, 1635041.43, , Monthly surplus
20670221, 入金, CASH, 1639073.88, , Monthly surplus
20670321, 买入, VT, 295760.93, 1479, Vanguard Total World Stock ETF
20670321, 买入, ANT, 295760.93, 1479, Anthropic
20670321, 买入, GOOGL, 295760.93, 1479, Alphabet (Google)
20670321, 买入, META, 295760.93, 1479, Meta Platforms
20670321, 买入, AAPL, 295760.93, 1479, Apple
20670321, 入金, CASH, 1643116.28, , Monthly surplus
20670421, 入金, CASH, 1647168.65, , Monthly surplus
20670521, 入金, CASH, 1651231.01, , Monthly surplus
20670621, 买入, VT, 297954.61, 1490, Vanguard Total World Stock ETF
20670621, 买入, ANT, 297954.61, 1490, Anthropic
20670621, 买入, GOOGL, 297954.61, 1490, Alphabet (Google)
20670621, 买入, META, 297954.61, 1490, Meta Platforms
20670621, 买入, AAPL, 297954.61, 1490, Apple
20670621, 入金, CASH, 1655303.39, , Monthly surplus
20670721, 入金, CASH, 1659385.82, , Monthly surplus
20670821, 入金, CASH, 1663478.31, , Monthly surplus
20670921, 买入, VT, 300164.56, 1501, Vanguard Total World Stock ETF
20670921, 买入, ANT, 300164.56, 1501, Anthropic
20670921, 买入, GOOGL, 300164.56, 1501, Alphabet (Google)
20670921, 买入, META, 300164.56, 1501, Meta Platforms
20670921, 买入, AAPL, 300164.56, 1501, Apple
20670921, 入金, CASH, 1667580.90, , Monthly surplus
20671021, 入金, CASH, 1671693.60, , Monthly surplus
20671121, 入金, CASH, 1675816.45, , Monthly surplus
20671221, 买入, VT, 302390.90, 1512, Vanguard Total World Stock ETF
20671221, 买入, ANT, 302390.90, 1512, Anthropic
20671221, 买入, GOOGL, 302390.90, 1512, Alphabet (Google)
20671221, 买入, META, 302390.90, 1512, Meta Platforms
20671221, 买入, AAPL, 302390.90, 1512, Apple
20671221, 入金, CASH, 1679949.46, , Monthly surplus
20680121, 入金, CASH, 1684092.67, , Monthly surplus
20680221, 入金, CASH, 1688246.10, , Monthly surplus
20680321, 买入, VT, 304633.76, 1523, Vanguard Total World Stock ETF
20680321, 买入, ANT, 304633.76, 1523, Anthropic
20680321, 买入, GOOGL, 304633.76, 1523, Alphabet (Google)
20680321, 买入, META, 304633.76, 1523, Meta Platforms
20680321, 买入, AAPL, 304633.76, 1523, Apple
20680321, 入金, CASH, 1692409.77, , Monthly surplus
20680421, 入金, CASH, 1696583.71, , Monthly surplus
20680521, 入金, CASH, 1700767.94, , Monthly surplus
20680621, 买入, VT, 306893.25, 1534, Vanguard Total World Stock ETF
20680621, 买入, ANT, 306893.25, 1534, Anthropic
20680621, 买入, GOOGL, 306893.25, 1534, Alphabet (Google)
20680621, 买入, META, 306893.25, 1534, Meta Platforms
20680621, 买入, AAPL, 306893.25, 1534, Apple
20680621, 入金, CASH, 1704962.49, , Monthly surplus
20680721, 入金, CASH, 1709167.39, , Monthly surplus
20680821, 入金, CASH, 1713382.66, , Monthly surplus
20680921, 买入, VT, 309169.50, 1546, Vanguard Total World Stock ETF
20680921, 买入, ANT, 309169.50, 1546, Anthropic
20680921, 买入, GOOGL, 309169.50, 1546, Alphabet (Google)
20680921, 买入, META, 309169.50, 1546, Meta Platforms
20680921, 买入, AAPL, 309169.50, 1546, Apple
20680921, 入金, CASH, 1717608.32, , Monthly surplus
20681021, 入金, CASH, 1721844.41, , Monthly surplus
20681121, 入金, CASH, 1726090.94, , Monthly surplus
20681221, 买入, VT, 311462.63, 1557, Vanguard Total World Stock ETF
20681221, 买入, ANT, 311462.63, 1557, Anthropic
20681221, 买入, GOOGL, 311462.63, 1557, Alphabet (Google)
20681221, 买入, META, 311462.63, 1557, Meta Platforms
20681221, 买入, AAPL, 311462.63, 1557, Apple
20681221, 入金, CASH, 1730347.95, , Monthly surplus
20690121, 入金, CASH, 1734615.45, , Monthly surplus
20690221, 入金, CASH, 1738893.48, , Monthly surplus
20690321, 买入, VT, 313772.77, 1569, Vanguard Total World Stock ETF
20690321, 买入, ANT, 313772.77, 1569, Anthropic
20690321, 买入, GOOGL, 313772.77, 1569, Alphabet (Google)
20690321, 买入, META, 313772.77, 1569, Meta Platforms
20690321, 买入, AAPL, 313772.77, 1569, Apple
20690321, 入金, CASH, 1743182.06, , Monthly surplus
20690421, 入金, CASH, 1747481.22, , Monthly surplus
20690521, 入金, CASH, 1751790.98, , Monthly surplus
20690621, 买入, VT, 316100.05, 1581, Vanguard Total World Stock ETF
20690621, 买入, ANT, 316100.05, 1581, Anthropic
20690621, 买入, GOOGL, 316100.05, 1581, Alphabet (Google)
20690621, 买入, META, 316100.05, 1581, Meta Platforms
20690621, 买入, AAPL, 316100.05, 1581, Apple
20690621, 入金, CASH, 1756111.37, , Monthly surplus
20690721, 入金, CASH, 1760442.41, , Monthly surplus
20690821, 入金, CASH, 1764784.14, , Monthly surplus
20690921, 买入, VT, 318444.58, 1592, Vanguard Total World Stock ETF
20690921, 买入, ANT, 318444.58, 1592, Anthropic
20690921, 买入, GOOGL, 318444.58, 1592, Alphabet (Google)
20690921, 买入, META, 318444.58, 1592, Meta Platforms
20690921, 买入, AAPL, 318444.58, 1592, Apple
20690921, 入金, CASH, 1769136.57, , Monthly surplus
20691021, 入金, CASH, 1773499.74, , Monthly surplus
20691121, 入金, CASH, 1777873.67, , Monthly surplus
20691221, 买入, VT, 320806.51, 1604, Vanguard Total World Stock ETF
20691221, 买入, ANT, 320806.51, 1604, Anthropic
20691221, 买入, GOOGL, 320806.51, 1604, Alphabet (Google)
20691221, 买入, META, 320806.51, 1604, Meta Platforms
20691221, 买入, AAPL, 320806.51, 1604, Apple
20691221, 入金, CASH, 1782258.39, , Monthly surplus
20700121, 入金, CASH, 1786653.92, , Monthly surplus
20700221, 入金, CASH, 1791060.29, , Monthly surplus
20700321, 买入, VT, 323185.95, 1616, Vanguard Total World Stock ETF
20700321, 买入, ANT, 323185.95, 1616, Anthropic
20700321, 买入, GOOGL, 323185.95, 1616, Alphabet (Google)
20700321, 买入, META, 323185.95, 1616, Meta Platforms
20700321, 买入, AAPL, 323185.95, 1616, Apple
20700321, 入金, CASH, 1795477.52, , Monthly surplus
20700421, 入金, CASH, 1799905.66, , Monthly surplus
20700521, 入金, CASH, 1804344.71, , Monthly surplus
20700621, 买入, VT, 325583.05, 1628, Vanguard Total World Stock ETF
20700621, 买入, ANT, 325583.05, 1628, Anthropic
20700621, 买入, GOOGL, 325583.05, 1628, Alphabet (Google)
20700621, 买入, META, 325583.05, 1628, Meta Platforms
20700621, 买入, AAPL, 325583.05, 1628, Apple
20700621, 入金, CASH, 1808794.71, , Monthly surplus
20700721, 入金, CASH, 1813255.68, , Monthly surplus
20700821, 入金, CASH, 1817727.66, , Monthly surplus
20700921, 买入, VT, 327997.92, 1640, Vanguard Total World Stock ETF
20700921, 买入, ANT, 327997.92, 1640, Anthropic
20700921, 买入, GOOGL, 327997.92, 1640, Alphabet (Google)
20700921, 买入, META, 327997.92, 1640, Meta Platforms
20700921, 买入, AAPL, 327997.92, 1640, Apple
20700921, 入金, CASH, 1822210.67, , Monthly surplus
20701021, 入金, CASH, 1826704.73, , Monthly surplus
20701121, 入金, CASH, 1831209.88, , Monthly surplus
20701221, 买入, VT, 330430.70, 1652, Vanguard Total World Stock ETF
20701221, 买入, ANT, 330430.70, 1652, Anthropic
20701221, 买入, GOOGL, 330430.70, 1652, Alphabet (Google)
20701221, 买入, META, 330430.70, 1652, Meta Platforms
20701221, 买入, AAPL, 330430.70, 1652, Apple
20701221, 入金, CASH, 1835726.14, , Monthly surplus
20710121, 入金, CASH, 1840253.53, , Monthly surplus
20710221, 入金, CASH, 1844792.09, , Monthly surplus
20710321, 买入, VT, 332881.53, 1664, Vanguard Total World Stock ETF
20710321, 买入, ANT, 332881.53, 1664, Anthropic
20710321, 买入, GOOGL, 332881.53, 1664, Alphabet (Google)
20710321, 买入, META, 332881.53, 1664, Meta Platforms
20710321, 买入, AAPL, 332881.53, 1664, Apple
20710321, 入金, CASH, 1849341.85, , Monthly surplus
20710421, 入金, CASH, 1853902.83, , Monthly surplus
20710521, 入金, CASH, 1858475.05, , Monthly surplus
20710621, 买入, VT, 335350.54, 1677, Vanguard Total World Stock ETF
20710621, 买入, ANT, 335350.54, 1677, Anthropic
20710621, 买入, GOOGL, 335350.54, 1677, Alphabet (Google)
20710621, 买入, META, 335350.54, 1677, Meta Platforms
20710621, 买入, AAPL, 335350.54, 1677, Apple
20710621, 入金, CASH, 1863058.55, , Monthly surplus
20710721, 入金, CASH, 1867653.36, , Monthly surplus
20710821, 入金, CASH, 1872259.49, , Monthly surplus
20710921, 买入, VT, 337837.86, 1689, Vanguard Total World Stock ETF
20710921, 买入, ANT, 337837.86, 1689, Anthropic
20710921, 买入, GOOGL, 337837.86, 1689, Alphabet (Google)
20710921, 买入, META, 337837.86, 1689, Meta Platforms
20710921, 买入, AAPL, 337837.86, 1689, Apple
20710921, 入金, CASH, 1876876.99, , Monthly surplus
20711021, 入金, CASH, 1881505.87, , Monthly surplus
20711121, 入金, CASH, 1886146.18, , Monthly surplus
20711221, 买入, VT, 340343.63, 1702, Vanguard Total World Stock ETF
20711221, 买入, ANT, 340343.63, 1702, Anthropic
20711221, 买入, GOOGL, 340343.63, 1702, Alphabet (Google)
20711221, 买入, META, 340343.63, 1702, Meta Platforms
20711221, 买入, AAPL, 340343.63, 1702, Apple
20711221, 入金, CASH, 1890797.92, , Monthly surplus
20720121, 入金, CASH, 1895461.14, , Monthly surplus
20720221, 入金, CASH, 1900135.86, , Monthly surplus
20720321, 买入, VT, 342867.98, 1714, Vanguard Total World Stock ETF
20720321, 买入, ANT, 342867.98, 1714, Anthropic
20720321, 买入, GOOGL, 342867.98, 1714, Alphabet (Google)
20720321, 买入, META, 342867.98, 1714, Meta Platforms
20720321, 买入, AAPL, 342867.98, 1714, Apple
20720321, 入金, CASH, 1904822.10, , Monthly surplus
20720421, 入金, CASH, 1909519.91, , Monthly surplus
20720521, 入金, CASH, 1914229.30, , Monthly surplus
20720621, 买入, VT, 345411.06, 1727, Vanguard Total World Stock ETF
20720621, 买入, ANT, 345411.06, 1727, Anthropic
20720621, 买入, GOOGL, 345411.06, 1727, Alphabet (Google)
20720621, 买入, META, 345411.06, 1727, Meta Platforms
20720621, 买入, AAPL, 345411.06, 1727, Apple
20720621, 入金, CASH, 1918950.31, , Monthly surplus
20720721, 入金, CASH, 1923682.96, , Monthly surplus
20720821, 入金, CASH, 1928427.28, , Monthly surplus
20720921, 买入, VT, 347972.99, 1740, Vanguard Total World Stock ETF
20720921, 买入, ANT, 347972.99, 1740, Anthropic
20720921, 买入, GOOGL, 347972.99, 1740, Alphabet (Google)
20720921, 买入, META, 347972.99, 1740, Meta Platforms
20720921, 买入, AAPL, 347972.99, 1740, Apple
20720921, 入金, CASH, 1933183.30, , Monthly surplus
20721021, 入金, CASH, 1937951.05, , Monthly surplus
20721121, 入金, CASH, 1942730.56, , Monthly surplus
20721221, 买入, VT, 350553.93, 1753, Vanguard Total World Stock ETF
20721221, 买入, ANT, 350553.93, 1753, Anthropic
20721221, 买入, GOOGL, 350553.93, 1753, Alphabet (Google)
20721221, 买入, META, 350553.93, 1753, Meta Platforms
20721221, 买入, AAPL, 350553.93, 1753, Apple
20721221, 入金, CASH, 1947521.86, , Monthly surplus
20730121, 入金, CASH, 1952324.97, , Monthly surplus
20730221, 入金, CASH, 1957139.93, , Monthly surplus
20730321, 买入, VT, 353154.02, 1766, Vanguard Total World Stock ETF
20730321, 买入, ANT, 353154.02, 1766, Anthropic
20730321, 买入, GOOGL, 353154.02, 1766, Alphabet (Google)
20730321, 买入, META, 353154.02, 1766, Meta Platforms
20730321, 买入, AAPL, 353154.02, 1766, Apple
20730321, 入金, CASH, 1961966.77, , Monthly surplus
20730421, 入金, CASH, 1966805.51, , Monthly surplus
20730521, 入金, CASH, 1971656.18, , Monthly surplus
20730621, 买入, VT, 355773.39, 1779, Vanguard Total World Stock ETF
20730621, 买入, ANT, 355773.39, 1779, Anthropic
20730621, 买入, GOOGL, 355773.39, 1779, Alphabet (Google)
20730621, 买入, META, 355773.39, 1779, Meta Platforms
20730621, 买入, AAPL, 355773.39, 1779, Apple
20730621, 入金, CASH, 1976518.82, , Monthly surplus
20730721, 入金, CASH, 1981393.44, , Monthly surplus
20730821, 入金, CASH, 1986280.10, , Monthly surplus
20730921, 买入, VT, 358412.18, 1792, Vanguard Total World Stock ETF
20730921, 买入, ANT, 358412.18, 1792, Anthropic
20730921, 买入, GOOGL, 358412.18, 1792, Alphabet (Google)
20730921, 买入, META, 358412.18, 1792, Meta Platforms
20730921, 买入, AAPL, 358412.18, 1792, Apple
20730921, 入金, CASH, 1991178.80, , Monthly surplus
20731021, 入金, CASH, 1996089.58, , Monthly surplus
20731121, 入金, CASH, 2001012.48, , Monthly surplus
20731221, 买入, VT, 361070.55, 1805, Vanguard Total World Stock ETF
20731221, 买入, ANT, 361070.55, 1805, Anthropic
20731221, 买入, GOOGL, 361070.55, 1805, Alphabet (Google)
20731221, 买入, META, 361070.55, 1805, Meta Platforms
20731221, 买入, AAPL, 361070.55, 1805, Apple
20731221, 入金, CASH, 2005947.51, , Monthly surplus
20740121, 入金, CASH, 2010894.72, , Monthly surplus
20740221, 入金, CASH, 2015854.13, , Monthly surplus
20740321, 买入, VT, 363748.64, 1819, Vanguard Total World Stock ETF
20740321, 买入, ANT, 363748.64, 1819, Anthropic
20740321, 买入, GOOGL, 363748.64, 1819, Alphabet (Google)
20740321, 买入, META, 363748.64, 1819, Meta Platforms
20740321, 买入, AAPL, 363748.64, 1819, Apple
20740321, 入金, CASH, 2020825.77, , Monthly surplus
20740421, 入金, CASH, 2025809.67, , Monthly surplus
20740521, 入金, CASH, 2030805.87, , Monthly surplus
20740621, 买入, VT, 366446.59, 1832, Vanguard Total World Stock ETF
20740621, 买入, ANT, 366446.59, 1832, Anthropic
20740621, 买入, GOOGL, 366446.59, 1832, Alphabet (Google)
20740621, 买入, META, 366446.59, 1832, Meta Platforms
20740621, 买入, AAPL, 366446.59, 1832, Apple
20740621, 入金, CASH, 2035814.38, , Monthly surplus
20740721, 入金, CASH, 2040835.25, , Monthly surplus
20740821, 入金, CASH, 2045868.50, , Monthly surplus
20740921, 买入, VT, 369164.55, 1846, Vanguard Total World Stock ETF
20740921, 买入, ANT, 369164.55, 1846, Anthropic
20740921, 买入, GOOGL, 369164.55, 1846, Alphabet (Google)
20740921, 买入, META, 369164.55, 1846, Meta Platforms
20740921, 买入, AAPL, 369164.55, 1846, Apple
20740921, 入金, CASH, 2050914.16, , Monthly surplus
20741021, 入金, CASH, 2055972.27, , Monthly surplus
20741121, 入金, CASH, 2061042.85, , Monthly surplus
20741221, 买入, VT, 371902.67, 1860, Vanguard Total World Stock ETF
20741221, 买入, ANT, 371902.67, 1860, Anthropic
20741221, 买入, GOOGL, 371902.67, 1860, Alphabet (Google)
20741221, 买入, META, 371902.67, 1860, Meta Platforms
20741221, 买入, AAPL, 371902.67, 1860, Apple
20741221, 入金, CASH, 2066125.94, , Monthly surplus
20750121, 入金, CASH, 2071221.56, , Monthly surplus
20750221, 入金, CASH, 2076329.75, , Monthly surplus
20750321, 买入, VT, 374661.10, 1873, Vanguard Total World Stock ETF
20750321, 买入, ANT, 374661.10, 1873, Anthropic
20750321, 买入, GOOGL, 374661.10, 1873, Alphabet (Google)
20750321, 买入, META, 374661.10, 1873, Meta Platforms
20750321, 买入, AAPL, 374661.10, 1873, Apple
20750321, 入金, CASH, 2081450.54, , Monthly surplus
20750421, 入金, CASH, 2086583.96, , Monthly surplus
20750521, 入金, CASH, 2091730.04, , Monthly surplus
20750621, 买入, VT, 377439.99, 1887, Vanguard Total World Stock ETF
20750621, 买入, ANT, 377439.99, 1887, Anthropic
20750621, 买入, GOOGL, 377439.99, 1887, Alphabet (Google)
20750621, 买入, META, 377439.99, 1887, Meta Platforms
20750621, 买入, AAPL, 377439.99, 1887, Apple
20750621, 入金, CASH, 2096888.81, , Monthly surplus
20750721, 入金, CASH, 2102060.31, , Monthly surplus
20750821, 入金, CASH, 2107244.55, , Monthly surplus
20750921, 买入, VT, 380239.49, 1901, Vanguard Total World Stock ETF
20750921, 买入, ANT, 380239.49, 1901, Anthropic
20750921, 买入, GOOGL, 380239.49, 1901, Alphabet (Google)
20750921, 买入, META, 380239.49, 1901, Meta Platforms
20750921, 买入, AAPL, 380239.49, 1901, Apple
20750921, 入金, CASH, 2112441.59, , Monthly surplus
20751021, 入金, CASH, 2117651.44, , Monthly surplus
20751121, 入金, CASH, 2122874.14, , Monthly surplus
20751221, 买入, VT, 383059.75, 1915, Vanguard Total World Stock ETF
20751221, 买入, ANT, 383059.75, 1915, Anthropic
20751221, 买入, GOOGL, 383059.75, 1915, Alphabet (Google)
20751221, 买入, META, 383059.75, 1915, Meta Platforms
20751221, 买入, AAPL, 383059.75, 1915, Apple
20751221, 入金, CASH, 2128109.72, , Monthly surplus
20760121, 入金, CASH, 2133358.21, , Monthly surplus
20760221, 入金, CASH, 2138619.65, , Monthly surplus
20760321, 买入, VT, 385900.93, 1930, Vanguard Total World Stock ETF
20760321, 买入, ANT, 385900.93, 1930, Anthropic
20760321, 买入, GOOGL, 385900.93, 1930, Alphabet (Google)
20760321, 买入, META, 385900.93, 1930, Meta Platforms
20760321, 买入, AAPL, 385900.93, 1930, Apple
20760321, 入金, CASH, 2143894.06, , Monthly surplus
20760421, 入金, CASH, 2149181.48, , Monthly surplus
20760521, 入金, CASH, 2154481.94, , Monthly surplus
20760621, 买入, VT, 388763.19, 1944, Vanguard Total World Stock ETF
20760621, 买入, ANT, 388763.19, 1944, Anthropic
20760621, 买入, GOOGL, 388763.19, 1944, Alphabet (Google)
20760621, 买入, META, 388763.19, 1944, Meta Platforms
20760621, 买入, AAPL, 388763.19, 1944, Apple
20760621, 入金, CASH, 2159795.48, , Monthly surplus
20760721, 入金, CASH, 2165122.11, , Monthly surplus
20760821, 入金, CASH, 2170461.89, , Monthly surplus
20760921, 买入, VT, 391646.67, 1958, Vanguard Total World Stock ETF
20760921, 买入, ANT, 391646.67, 1958, Anthropic
20760921, 买入, GOOGL, 391646.67, 1958, Alphabet (Google)
20760921, 买入, META, 391646.67, 1958, Meta Platforms
20760921, 买入, AAPL, 391646.67, 1958, Apple
20760921, 入金, CASH, 2175814.83, , Monthly surplus
20761021, 入金, CASH, 2181180.98, , Monthly surplus
20761121, 入金, CASH, 2186560.36, , Monthly surplus
20761221, 买入, VT, 394551.54, 1973, Vanguard Total World Stock ETF
20761221, 买入, ANT, 394551.54, 1973, Anthropic
20761221, 买入, GOOGL, 394551.54, 1973, Alphabet (Google)
20761221, 买入, META, 394551.54, 1973, Meta Platforms
20761221, 买入, AAPL, 394551.54, 1973, Apple
20761221, 入金, CASH, 2191953.01, , Monthly surplus
`;
