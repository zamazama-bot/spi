/* SPI 対策 全問題データ */
const SPI_QUESTIONS = {

  /* ─────────── 言語（SPI3） ─────────── */
  verbal: [
    /* 二語関係 */
    {
      id: 'v001', category: 'verbal', subcategory: '二語関係',
      question: '「医師：患者」と同じ関係のものを選べ。',
      options: ['教師：生徒', '親：子', '上司：部下', '警察：市民'],
      answer: 0,
      explanation: '医師は患者に医療サービスを提供する職業関係。教師も生徒に教育サービスを提供する同じ構造。「親：子」は産む/産まれる関係、「上司：部下」は指示命令の関係で異なる。'
    },
    {
      id: 'v002', category: 'verbal', subcategory: '二語関係',
      question: '「葉：木」と同じ関係のものを選べ。',
      options: ['枝：葉', '指：手', '花：庭', '海：魚'],
      answer: 1,
      explanation: '葉は木の一部（部分と全体の関係）。同様に指は手の一部分。「枝：葉」は上位と下位、「花：庭」「海：魚」は場所と生物の関係で異なる。'
    },
    {
      id: 'v003', category: 'verbal', subcategory: '二語関係',
      question: '「春：夏」と同じ関係のものを選べ。',
      options: ['朝：夜', '月曜日：水曜日', '火曜日：水曜日', '子供：大人'],
      answer: 2,
      explanation: '春と夏は順序が連続している（春の直後が夏）。火曜日と水曜日も同様に連続する。「朝：夜」は対義語、「月曜日：水曜日」は1つ飛ばし、「子供：大人」は成長の関係で異なる。'
    },
    {
      id: 'v004', category: 'verbal', subcategory: '二語関係',
      question: '「鉛筆：書く」と同じ関係のものを選べ。',
      options: ['本：図書館', 'はさみ：切る', '走る：足', '料理：キッチン'],
      answer: 1,
      explanation: '鉛筆は「書く」という行為に使う道具（道具：行為の関係）。はさみも「切る」という行為に使う道具で同じ構造。'
    },
    {
      id: 'v005', category: 'verbal', subcategory: '二語関係',
      question: '「前進：後退」と同じ関係のものを選べ。',
      options: ['質問：回答', '始まり：終わり', '勝利：敗北', '利益：損害'],
      answer: 2,
      explanation: '「前進」と「後退」は全く反対の意味を持つ対義語。「勝利」と「敗北」も明確な対義語。「質問：回答」「始まり：終わり」は対になるが対義語ではなく補完関係、「利益：損害」も意味は逆だが正確な対義語ペア。最も典型的な対義語は「勝利：敗北」。'
    },
    {
      id: 'v006', category: 'verbal', subcategory: '二語関係',
      question: '「サクラ：木」と同じ関係のものを選べ。',
      options: ['葉：森', '犬：哺乳類', '太陽：空', '川：海'],
      answer: 1,
      explanation: 'サクラは木の一種（個体が上位カテゴリに含まれる関係）。犬も哺乳類の一種で同じ構造。「葉：森」「川：海」は部分と全体の関係、「太陽：空」は位置関係。'
    },
    {
      id: 'v007', category: 'verbal', subcategory: '二語関係',
      question: '「小麦：パン」と同じ関係のものを選べ。',
      options: ['農家：野菜', '牛乳：チーズ', '夏：スイカ', '店：商品'],
      answer: 1,
      explanation: '小麦からパンを作る（原材料：製品の関係）。牛乳からチーズを作るのも同じ原材料と製品の関係。「農家：野菜」は職業と生産物、「夏：スイカ」は季節と旬の食物。'
    },
    {
      id: 'v008', category: 'verbal', subcategory: '二語関係',
      question: '「原因：結果」と同じ関係のものを選べ。',
      options: ['努力：成功', '太陽：月', '兄：弟', '東京：大阪'],
      answer: 0,
      explanation: '原因があって結果が生じる（因果関係）。努力によって成功が生まれるのも因果関係で同じ構造。「太陽：月」は天体、「兄：弟」は兄弟関係、「東京：大阪」は並列関係。'
    },

    /* 語句の意味 */
    {
      id: 'v009', category: 'verbal', subcategory: '語句の意味',
      question: '「逡巡（しゅんじゅん）」の意味に最も近いものを選べ。',
      options: ['驚くこと', 'ためらうこと', '急ぐこと', '怒ること'],
      answer: 1,
      explanation: '「逡巡」はためらい、決断できずに行ったり来たりすること。「躊躇（ちゅうちょ）」と似た意味。'
    },
    {
      id: 'v010', category: 'verbal', subcategory: '語句の意味',
      question: '「冗長（じょうちょう）」の意味に最も近いものを選べ。',
      options: ['簡潔であること', '必要以上に長くくどいこと', '正確であること', '軽率であること'],
      answer: 1,
      explanation: '「冗長」は文章や話が長すぎてくどいこと。ビジネス文書では「冗長な表現を避ける」のように使う。'
    },
    {
      id: 'v011', category: 'verbal', subcategory: '語句の意味',
      question: '「恣意的（しいてき）」の意味に最も近いものを選べ。',
      options: ['計画的な', '客観的な', '自分勝手な', '論理的な'],
      answer: 2,
      explanation: '「恣意的」は自分の気ままや都合に従うさま。「恣意的な判断」とは根拠なく自分の思い込みで判断すること。'
    },
    {
      id: 'v012', category: 'verbal', subcategory: '語句の意味',
      question: '「頓挫（とんざ）」の意味に最も近いものを選べ。',
      options: ['完成すること', '途中で行き詰まること', '大きく成功すること', '新たに始まること'],
      answer: 1,
      explanation: '「頓挫」は計画や物事が途中で行き詰まり止まること。「プロジェクトが頓挫した」のように使う。'
    },
    {
      id: 'v013', category: 'verbal', subcategory: '語句の意味',
      question: '「齟齬（そご）」の意味に最も近いものを選べ。',
      options: ['調和すること', '完全に一致すること', 'かみ合わないこと', '補い合うこと'],
      answer: 2,
      explanation: '「齟齬」は物事がうまくかみ合わず、食い違いが生じること。「認識に齟齬がある」などと使う。'
    },
    {
      id: 'v014', category: 'verbal', subcategory: '語句の意味',
      question: '「敷衍（ふえん）」の意味に最も近いものを選べ。',
      options: ['詳しく説明すること', '隠すこと', '否定すること', '要約すること'],
      answer: 0,
      explanation: '「敷衍」は意味や内容を広げて詳しく説明すること。論文や講義で概念を「敷衍する」と使う。'
    },
    {
      id: 'v015', category: 'verbal', subcategory: '語句の意味',
      question: '「無聊（ぶりょう）」の意味に最も近いものを選べ。',
      options: ['退屈', '怒り', '孤独', '空腹'],
      answer: 0,
      explanation: '「無聊」は慰めるものがなく退屈な状態。「無聊を慰める」「無聊をかこつ」のように使う。'
    },

    /* 語句の用法 */
    {
      id: 'v016', category: 'verbal', subcategory: '語句の用法',
      question: '「的確」の使い方として最も適切なものを選べ。',
      options: ['的確な心配をしている', '的確な意見を述べた', '的確に疲れた', '的確な食事をした'],
      answer: 1,
      explanation: '「的確」は「的を射て正確な」という意味。「的確な意見・判断・指示」のように使う。気持ちや体の状態には使わない。'
    },
    {
      id: 'v017', category: 'verbal', subcategory: '語句の用法',
      question: '「失笑」の使い方として最も適切なものを選べ。',
      options: ['失笑して大声で笑った', '彼の演技に失笑が漏れた', '失笑する映画を観た', '彼女の美しさに失笑した'],
      answer: 1,
      explanation: '「失笑」はおかしさやあきれを抑えられず、思わず笑ってしまうこと。大声で笑うことではない。意図せず「漏れる」という表現と合う。'
    },
    {
      id: 'v018', category: 'verbal', subcategory: '語句の用法',
      question: '「反芻（はんすう）」の使い方として最も適切なものを選べ。',
      options: ['反芻して成果を発表した', '反芻して新アイデアを出した', '先生の言葉を反芻した', '反芻して怒った'],
      answer: 2,
      explanation: '「反芻」は聞いたことや読んだことを何度も頭の中で繰り返し考えること。牛が食物を反芻するイメージが語源。「言葉を反芻する」が自然な使い方。'
    },
    {
      id: 'v019', category: 'verbal', subcategory: '語句の用法',
      question: '「刷新（さっしん）」の使い方として最も適切なものを選べ。',
      options: ['刷新した問題', '組織を刷新する', '刷新な考え方', '刷新して走る'],
      answer: 1,
      explanation: '「刷新」は古いものを完全に新しくすること。「組織を刷新する」「制度を刷新する」のように動詞として使う。形容詞や副詞として「刷新な・刷新して」とは使わない。'
    },
    {
      id: 'v020', category: 'verbal', subcategory: '語句の用法',
      question: '「重複（ちょうふく）」の使い方として最も適切なものを選べ。',
      options: ['重複な商品', 'データが重複している', '重複の才能を持つ', '重複して走る'],
      answer: 1,
      explanation: '「重複」は同じものが重なること。「データが重複している」「内容が重複する」のように使う。名詞・動詞として使うが形容動詞としては使わない。'
    },
    {
      id: 'v021', category: 'verbal', subcategory: '語句の用法',
      question: '「潜在（せんざい）」の使い方として最も適切なものを選べ。',
      options: ['潜在した建物', '潜在する友人', '潜在的な才能を引き出す', '潜在の食事'],
      answer: 2,
      explanation: '「潜在」は表面に現れていないが内在していること。「潜在的な才能・ニーズ・リスク」のように「潜在的な〇〇」の形で使うことが多い。'
    },
    {
      id: 'v022', category: 'verbal', subcategory: '語句の用法',
      question: '「憶測（おくそく）」の使い方として最も適切なものを選べ。',
      options: ['憶測の高い建物', '憶測を守る', '憶測で行動するのは危険だ', '憶測が完成した'],
      answer: 2,
      explanation: '「憶測」は根拠のない推測・見当。「憶測で判断する」「憶測に過ぎない」のように使う。'
    },

    /* 空欄補充 */
    {
      id: 'v023', category: 'verbal', subcategory: '空欄補充',
      question: '「彼の説明は（　）が通っていて、誰もが納得した。」\n（　）に入る最も適切な語を選べ。',
      options: ['筋', '線', '道', '脈'],
      answer: 0,
      explanation: '「筋が通っている」は論理や道理が整合しているという意味の慣用表現。「道が通っている」「線が通っている」は慣用句として成立しない。'
    },
    {
      id: 'v024', category: 'verbal', subcategory: '空欄補充',
      question: '「長年の努力が（　）を結び、夢が実現した。」\n（　）に入る最も適切な語を選べ。',
      options: ['花', '実（み）', '芽', '葉'],
      answer: 1,
      explanation: '「実を結ぶ」は努力や取り組みが成果をもたらすという慣用表現。「花を結ぶ」「芽を結ぶ」は慣用句として使わない。'
    },
    {
      id: 'v025', category: 'verbal', subcategory: '空欄補充',
      question: '「彼は口が（　）で、秘密を守れない。」\n（　）に入る最も適切な語を選べ。',
      options: ['軽い', '大きい', '早い', '広い'],
      answer: 0,
      explanation: '「口が軽い」は秘密を守れず、すぐ話してしまうという意味の慣用表現。「口が重い」は反対に無口で話さないこと。'
    },
    {
      id: 'v026', category: 'verbal', subcategory: '空欄補充',
      question: '「疲労が（　）して、ついに倒れてしまった。」\n（　）に入る最も適切な語を選べ。',
      options: ['蓄積', '集積', '増加', '膨張'],
      answer: 0,
      explanation: '「疲労が蓄積する」は時間をかけて疲れが積み重なること。「集積」は物が集まる意味で物理的なものに使う。「疲労が増加する」は不自然。'
    },
    {
      id: 'v027', category: 'verbal', subcategory: '空欄補充',
      question: '「そのアイデアは（　）の余地がある。」\n（　）に入る最も適切な語を選べ。',
      options: ['改善', '修正', '改良', '検討'],
      answer: 3,
      explanation: '「検討の余地がある」は検討・考慮する必要があるという意味の表現。「改善の余地がある」も使えるが、この文脈では「まだ考える必要がある」という含意で「検討」が最も自然。'
    },
    {
      id: 'v028', category: 'verbal', subcategory: '空欄補充',
      question: '「現状に（　）することなく、常に挑戦し続けた。」\n（　）に入る最も適切な語を選べ。',
      options: ['満足', '充実', '充足', '満喫'],
      answer: 0,
      explanation: '「現状に満足することなく」は現在の状況で十分と思わず、という意味。「充実・充足・満喫」は現状への「不満」という文脈では使いにくい。'
    },
    {
      id: 'v029', category: 'verbal', subcategory: '空欄補充',
      question: '「（　）をかがめて通る必要がある低い入口だった。」\n（　）に入る最も適切な語を選べ。',
      options: ['頭', '腰', '首', '背'],
      answer: 1,
      explanation: '「腰をかがめる」は上半身を前に折り曲げる動作。低い場所を通るときの動作として最も自然な表現。「頭をかがめる」「首をかがめる」は不自然。'
    },
    {
      id: 'v030', category: 'verbal', subcategory: '空欄補充',
      question: '「新しいシステムの導入で、業務の（　）化を図る。」\n（　）に入る最も適切な語を選べ。',
      options: ['合理', '理性', '効率', '合法'],
      answer: 2,
      explanation: '「業務の効率化を図る」はビジネスで頻出の表現。「合理化」も使えるが、「合理化を図る」は人員削減のニュアンスを含む場合があり、「効率化」が最も一般的。'
    }
  ],

  /* ─────────── 非言語（SPI3） ─────────── */
  nonverbal: [
    /* 推論 */
    {
      id: 'nv001', category: 'nonverbal', subcategory: '推論',
      question: 'A、B、C、Dの4人の身長を比較した。\n・AはBより背が高い\n・CはAより背が高い\n・DはBより背が低い\n\n背が最も低いのは誰か？',
      options: ['A', 'B', 'C', 'D'],
      answer: 3,
      explanation: '整理すると C > A > B > D の順番。最も低いのは D。'
    },
    {
      id: 'nv002', category: 'nonverbal', subcategory: '推論',
      question: 'あるクラスに40人いる。数学が好きな生徒は25人、理科が好きな生徒は20人、どちらも好きな生徒は10人。\nどちらも好きでない生徒は何人か？',
      options: ['3人', '5人', '7人', '10人'],
      answer: 1,
      explanation: '数学のみ好き = 25-10 = 15人、理科のみ好き = 20-10 = 10人、両方好き = 10人。合計 = 35人。どちらも好きでない = 40-35 = 5人。'
    },
    {
      id: 'nv003', category: 'nonverbal', subcategory: '推論',
      question: 'P、Q、R、S、T の5人が試験を受けた。\n・QはPより点が高い\n・RはQより点が高い\n・SはPより点が低い\n・TはRより点が高い\n\n2番目に点が高いのは誰か？',
      options: ['P', 'Q', 'R', 'S'],
      answer: 2,
      explanation: '整理すると T > R > Q > P > S。2番目は R。'
    },
    {
      id: 'nv004', category: 'nonverbal', subcategory: '推論',
      question: '1から30までの整数のうち、3の倍数でも5の倍数でもない数は何個か？',
      options: ['14個', '15個', '16個', '17個'],
      answer: 2,
      explanation: '3の倍数: 10個（3,6,...,30）、5の倍数: 6個（5,10,...,30）、15の倍数: 2個（15,30）。\n3か5の倍数 = 10+6-2 = 14個。\nどちらでもない = 30-14 = 16個。'
    },
    {
      id: 'nv005', category: 'nonverbal', subcategory: '推論',
      question: '次の条件を満たす2桁の整数はいくつか？\n・3の倍数である\n・十の位の数字は一の位の数字より大きい\n・各桁の数字の和が12\n\nその整数はいくつか？',
      options: ['39', '48', '57', '93'],
      answer: 3,
      explanation: '各桁の和が12で十の位>一の位のペア: (9,3),(8,4),(7,5)。\n93=3×31 ✓、84=3×28 ✓、75=3×25 ✓。\n選択肢で「十の位>一の位かつ3の倍数かつ桁の和12」を全て満たすのは93（他は選択肢にない）。'
    },

    /* 確率 */
    {
      id: 'nv006', category: 'nonverbal', subcategory: '確率',
      question: 'コインを3回投げるとき、ちょうど2回表が出る確率は？',
      options: ['1/4', '3/8', '1/2', '5/8'],
      answer: 1,
      explanation: '3回中2回表が出る場合の数 = ₃C₂ = 3通り。全事象 = 2³ = 8通り。確率 = 3/8。'
    },
    {
      id: 'nv007', category: 'nonverbal', subcategory: '確率',
      question: '赤玉3個と白玉2個が入った袋から同時に2個取り出す。2個とも赤玉である確率は？',
      options: ['1/5', '3/10', '2/5', '1/2'],
      answer: 1,
      explanation: '全体の場合の数 = ₅C₂ = 10通り。赤2個 = ₃C₂ = 3通り。確率 = 3/10。'
    },
    {
      id: 'nv008', category: 'nonverbal', subcategory: '確率',
      question: '1〜6の番号が書かれたカードが各1枚ある。2枚引いたとき、合計が8以上になる確率は？',
      options: ['1/3', '2/5', '1/2', '3/5'],
      answer: 1,
      explanation: '全体 = ₆C₂ = 15通り。合計8以上のペア: (2,6),(3,5),(3,6),(4,5),(4,6),(5,6) = 6通り。確率 = 6/15 = 2/5。'
    },
    {
      id: 'nv009', category: 'nonverbal', subcategory: '確率',
      question: '袋に赤玉3個・青玉4個が入っている。1個取り出して色を確認し元に戻す。これを2回繰り返すとき、2回とも同じ色になる確率は？',
      options: ['12/49', '24/49', '25/49', '1/2'],
      answer: 2,
      explanation: 'P(赤赤) = (3/7)² = 9/49、P(青青) = (4/7)² = 16/49。同じ色 = 9/49+16/49 = 25/49。'
    },
    {
      id: 'nv010', category: 'nonverbal', subcategory: '確率',
      question: '大小2つのサイコロを振る。出る目の積が奇数になる確率は？',
      options: ['1/6', '1/4', '1/3', '1/2'],
      answer: 1,
      explanation: '積が奇数になるのは両方とも奇数のとき。大のサイコロが奇数=3/6=1/2、小も同様。P = 1/2 × 1/2 = 1/4。'
    },

    /* 速さ・時間・距離 */
    {
      id: 'nv011', category: 'nonverbal', subcategory: '速さ・時間・距離',
      question: '時速60kmで2時間走ったあと、時速40kmで1時間走った。全体の平均速度は何km/hか？（小数第2位を四捨五入）',
      options: ['50.0km/h', '52.0km/h', '53.3km/h', '55.0km/h'],
      answer: 2,
      explanation: '総距離 = 60×2 + 40×1 = 160km。総時間 = 3時間。平均速度 = 160÷3 ≈ 53.3km/h。'
    },
    {
      id: 'nv012', category: 'nonverbal', subcategory: '速さ・時間・距離',
      question: '兄が家を出発して5分後に、弟が同じ道を追いかけた。兄の速さは60m/分、弟の速さは100m/分。弟が兄に追いつくのは弟が出発してから何分後か？',
      options: ['6分後', '7.5分後', '10分後', '12分後'],
      answer: 1,
      explanation: '兄の先行距離 = 60×5 = 300m。追いつくまでの時間 = 300÷(100-60) = 300÷40 = 7.5分。'
    },
    {
      id: 'nv013', category: 'nonverbal', subcategory: '速さ・時間・距離',
      question: '電車（長さ100m）が秒速30mで走っている。長さ200mのトンネルを完全に通過するのに何秒かかるか？',
      options: ['7秒', '8秒', '10秒', '12秒'],
      answer: 2,
      explanation: '電車が完全に通過する距離 = トンネル + 電車の長さ = 200+100 = 300m。時間 = 300÷30 = 10秒。'
    },
    {
      id: 'nv014', category: 'nonverbal', subcategory: '速さ・時間・距離',
      question: 'AとBが同じ地点から反対方向に歩く。AはBの1.5倍の速さで歩く。2時間後に2人の距離が10kmになった。Aの速さは何km/hか？',
      options: ['2km/h', '2.5km/h', '3km/h', '4km/h'],
      answer: 2,
      explanation: 'Bの速さ=v、Aの速さ=1.5v。2時間後: (v+1.5v)×2=10 → 2.5v×2=10 → v=2km/h。A=1.5×2=3km/h。'
    },
    {
      id: 'nv015', category: 'nonverbal', subcategory: '速さ・時間・距離',
      question: '240kmの道のりを行きは時速60km、帰りは時速80kmで走った。往復の平均速度は約何km/hか？',
      options: ['68.6km/h', '70.0km/h', '72.0km/h', '75.0km/h'],
      answer: 0,
      explanation: '往復距離=480km。時間=240/60+240/80=4+3=7時間。平均速度=480÷7≈68.6km/h。単純平均(70km/h)と間違えないよう注意。'
    },

    /* 仕事算 */
    {
      id: 'nv016', category: 'nonverbal', subcategory: '仕事算',
      question: 'ある仕事をAだけでやると12日、Bだけでやると18日かかる。2人一緒にやると何日で終わるか？',
      options: ['6.0日', '7.2日', '8.0日', '9.0日'],
      answer: 1,
      explanation: 'A=1/12、B=1/18。合計=3/36+2/36=5/36。日数=36/5=7.2日。'
    },
    {
      id: 'nv017', category: 'nonverbal', subcategory: '仕事算',
      question: 'AとBが一緒に仕事をすると6日で終わる。AはBの2倍の速さで仕事をする。Aだけでやると何日かかるか？',
      options: ['6日', '7日', '9日', '12日'],
      answer: 2,
      explanation: 'B=x、A=2x。x+2x=3x=1/6なのでx=1/18。A=2/18=1/9。Aのみ=9日。'
    },
    {
      id: 'nv018', category: 'nonverbal', subcategory: '仕事算',
      question: 'A、B、Cの3人で仕事をすると4日で終わる。AとBで12日かかる。Cだけでやると何日かかるか？',
      options: ['4日', '5日', '6日', '8日'],
      answer: 2,
      explanation: 'A+B+C=1/4、A+B=1/12。C=1/4-1/12=3/12-1/12=2/12=1/6。Cのみ=6日。'
    },
    {
      id: 'nv019', category: 'nonverbal', subcategory: '仕事算',
      question: '蛇口Aで満タンにするのに30分、蛇口Bでは20分かかる。両方同時に開けると何分で満タンになるか？',
      options: ['10分', '12分', '15分', '25分'],
      answer: 1,
      explanation: 'A=1/30、B=1/20。合計=2/60+3/60=5/60=1/12。12分で満タン。'
    },
    {
      id: 'nv020', category: 'nonverbal', subcategory: '仕事算',
      question: 'ある仕事をAが1人でやると20日かかる。5日仕事をした後Bが加わり、さらに5日で仕事が終わった。Bだけでやると何日かかるか？',
      options: ['8日', '10日', '12日', '15日'],
      answer: 1,
      explanation: 'Aが5日で完成した量=5/20=1/4。残り=3/4。(1/20+1/B)×5=3/4 → 1/B=3/20-1/20=2/20=1/10。B=10日。'
    },

    /* 損益算 */
    {
      id: 'nv021', category: 'nonverbal', subcategory: '損益算',
      question: '原価1500円の商品に原価の20%増しで定価をつけた。定価の10%引きで販売したとき、利益は何円か？',
      options: ['60円', '90円', '120円', '150円'],
      answer: 2,
      explanation: '定価=1500×1.2=1800円。販売価格=1800×0.9=1620円。利益=1620-1500=120円。'
    },
    {
      id: 'nv022', category: 'nonverbal', subcategory: '損益算',
      question: '定価2000円の商品を25%引きで買い、さらにクーポン200円を使った。支払い額は何円か？',
      options: ['1100円', '1300円', '1400円', '1500円'],
      answer: 1,
      explanation: '25%引き=2000×0.75=1500円。クーポン使用=1500-200=1300円。'
    },
    {
      id: 'nv023', category: 'nonverbal', subcategory: '損益算',
      question: '原価の30%増しで定価をつけ、定価の20%引きで販売した。利益率は何%か？',
      options: ['2%', '4%', '6%', '10%'],
      answer: 1,
      explanation: '原価C。定価=1.3C。販売価格=1.3C×0.8=1.04C。利益率=(1.04C-C)/C=0.04=4%。'
    },
    {
      id: 'nv024', category: 'nonverbal', subcategory: '損益算',
      question: 'A商品は原価の40%増しで定価840円、B商品は原価の25%増しで定価750円。2商品の原価の合計は？',
      options: ['1100円', '1150円', '1200円', '1250円'],
      answer: 2,
      explanation: 'A原価=840÷1.4=600円。B原価=750÷1.25=600円。合計=1200円。'
    },

    /* 集合 */
    {
      id: 'nv025', category: 'nonverbal', subcategory: '集合',
      question: '100人中、スポーツが好きな人は70人、音楽が好きな人は60人。両方好きな人は最少で何人か？',
      options: ['20人', '30人', '40人', '50人'],
      answer: 1,
      explanation: '最少の重複 = 70+60-100 = 30人。ベン図で重なりが最小になるのはこの場合。'
    },
    {
      id: 'nv026', category: 'nonverbal', subcategory: '集合',
      question: '40人のクラスで数学が得意な人24人、英語が得意な人18人、どちらも得意でない人6人。両方得意な人は何人か？',
      options: ['6人', '8人', '10人', '12人'],
      answer: 1,
      explanation: '少なくとも一方得意 = 40-6 = 34人。24+18-x = 34 → x = 8人。'
    },
    {
      id: 'nv027', category: 'nonverbal', subcategory: '集合',
      question: '社員60人のうち、車を持つ人45人、自転車を持つ人30人。少なくとも一方を持つ人が55人のとき、両方持つ人は何人か？',
      options: ['15人', '20人', '25人', '30人'],
      answer: 1,
      explanation: '45+30-x = 55 → x = 20人。'
    },
    {
      id: 'nv028', category: 'nonverbal', subcategory: '集合',
      question: '200人のうち、映画を月1回以上観る人120人、本を月1冊以上読む人80人、どちらもしない人40人。どちらも行う人は何人か？',
      options: ['30人', '40人', '50人', '60人'],
      answer: 1,
      explanation: '少なくとも一方する = 200-40 = 160人。120+80-x = 160 → x = 40人。'
    },

    /* 割合と比 */
    {
      id: 'nv029', category: 'nonverbal', subcategory: '割合と比',
      question: 'A：B = 3：5、B：C = 4：7 のとき、A：C はいくらか？',
      options: ['3：7', '12：35', '15：28', '7：20'],
      answer: 1,
      explanation: 'Bを共通にする。A:B=3:5=12:20、B:C=4:7=20:35。よってA:C=12:35。'
    },
    {
      id: 'nv030', category: 'nonverbal', subcategory: '割合と比',
      question: 'ある数を20%増やした後、さらに20%減らした。元の数の何%になるか？',
      options: ['96%', '98%', '100%', '104%'],
      answer: 0,
      explanation: '1×1.2×0.8 = 0.96 = 96%。20%増やして20%減らしても元に戻らない点に注意。'
    }
  ],

  /* ─────────── 図形・数列（CUBIC） ─────────── */
  figure: [
    {
      id: 'f001', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n2, 5, 10, 17, 26, □',
      options: ['35', '37', '39', '41'],
      answer: 1,
      explanation: '隣との差: 3, 5, 7, 9, 11（奇数が増える）。次の差=11。26+11=37。'
    },
    {
      id: 'f002', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n1, 1, 2, 3, 5, 8, 13, □',
      options: ['18', '20', '21', '24'],
      answer: 2,
      explanation: 'フィボナッチ数列（前の2項を足す）。8+13=21。'
    },
    {
      id: 'f003', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n3, 6, 12, 24, □, 96',
      options: ['36', '40', '48', '56'],
      answer: 2,
      explanation: '各項が2倍になる等比数列。24×2=48。'
    },
    {
      id: 'f004', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n81, 27, 9, 3, □',
      options: ['0', '1', '2', '3'],
      answer: 1,
      explanation: '各項が1/3になる等比数列。3÷3=1。'
    },
    {
      id: 'f005', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n2, 6, 12, 20, 30, □',
      options: ['40', '42', '44', '48'],
      answer: 1,
      explanation: 'n(n+1)の数列。1×2=2, 2×3=6, ..., 5×6=30, 6×7=42。'
    },
    {
      id: 'f006', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n1, 4, 9, 16, 25, □',
      options: ['30', '34', '36', '42'],
      answer: 2,
      explanation: '平方数（n²）の数列。6²=36。'
    },
    {
      id: 'f007', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n5, 8, 13, 20, 29, □',
      options: ['38', '40', '42', '45'],
      answer: 1,
      explanation: '差の数列: 3, 5, 7, 9, 11（奇数増加）。29+11=40。'
    },
    {
      id: 'f008', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n1, 2, 4, 7, 11, 16, □',
      options: ['20', '22', '24', '26'],
      answer: 1,
      explanation: '差の数列: 1, 2, 3, 4, 5, 6。次の差=6。16+6=22。'
    },
    {
      id: 'f009', category: 'figure', subcategory: '数列',
      question: 'マッチ棒で正方形を横に並べる。1個では4本、2個では7本、3個では10本必要。10個並べるには何本必要か？',
      options: ['29本', '30本', '31本', '33本'],
      answer: 2,
      explanation: 'n個のとき 3n+1 本。n=10: 3×10+1=31本。'
    },
    {
      id: 'f010', category: 'figure', subcategory: '数列',
      question: '次の規則性のある数の□を選べ。\n2÷□ = □÷8（□には同じ数が入る）',
      options: ['2', '3', '4', '6'],
      answer: 2,
      explanation: '2/x = x/8 → x² = 16 → x = 4。'
    },
    {
      id: 'f011', category: 'figure', subcategory: '数列',
      question: '次の数列の□に入る数を選べ。\n64, 32, 16, 8, □, 2',
      options: ['3', '4', '5', '6'],
      answer: 1,
      explanation: '各項が1/2の等比数列。8÷2=4。'
    },
    {
      id: 'f012', category: 'figure', subcategory: 'パターン',
      question: '「1が1個、2が2個、3が3個、4が4個…」と並ぶ数列\n1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …\nこの数列の20番目の数は？',
      options: ['5', '6', '7', '8'],
      answer: 1,
      explanation: '1〜n個の合計 = n(n+1)/2。\n1〜5の合計=15、1〜6の合計=21。\n16〜21番目は全て「6」なので、20番目は6。'
    },
    {
      id: 'f013', category: 'figure', subcategory: 'パターン',
      question: '「A, C, E, G, □」の□に入るアルファベットを選べ。',
      options: ['H', 'I', 'J', 'K'],
      answer: 1,
      explanation: '1文字おきに進む（A=1, C=3, E=5, G=7, I=9）。次はI。'
    },
    {
      id: 'f014', category: 'figure', subcategory: 'パターン',
      question: '次の数列の□に入る数を選べ。\n2, 3, 5, 8, 13, 21, □',
      options: ['30', '32', '34', '37'],
      answer: 2,
      explanation: '差の数列: 1, 2, 3, 5, 8（フィボナッチ数列の差）。21+13=34。または各項=前2項の和: 21+13=34。'
    },
    {
      id: 'f015', category: 'figure', subcategory: 'パターン',
      question: '次の数の規則を選べ。\n2, 5, 11, 23, 47, □',
      options: ['88', '92', '94', '95'],
      answer: 3,
      explanation: '各項は前の項を2倍して1を足したもの: 2×2+1=5, 5×2+1=11, 11×2+1=23, 23×2+1=47, 47×2+1=95。'
    }
  ],

  /* ─────────── 論理推論（CUBIC） ─────────── */
  logic: [
    /* 命題推論 */
    {
      id: 'l001', category: 'logic', subcategory: '命題推論',
      question: '次の前提から論理的に確実に言えることを選べ。\n前提1：A社の全商品は国産品である\n前提2：この商品はA社の商品である',
      options: ['この商品は国産品である', '国産品はすべてA社の商品だ', 'A社以外に国産品はない', '何も言えない'],
      answer: 0,
      explanation: '「全A社商品→国産品」かつ「この商品はA社商品」より、「この商品→国産品」が成立。三段論法の基本。'
    },
    {
      id: 'l002', category: 'logic', subcategory: '命題推論',
      question: '「P→Q（PならばQ）」と「Q→R（QならばR）」が成立するとき、確実に言えることは？',
      options: ['R→P', 'P→R', 'Q→P', '¬P→¬Q'],
      answer: 1,
      explanation: '三段論法：P→QかつQ→R が成立するとき、P→R が確実に言える。これは推移律と呼ばれる基本的な論理規則。'
    },
    {
      id: 'l003', category: 'logic', subcategory: '命題推論',
      question: '「すべての社員は会議に参加した」「花子は会議に参加しなかった」\nこれらから確実に言えることは？',
      options: ['花子は社員だ', '花子は社員ではない', '会議は開催されなかった', '何も言えない'],
      answer: 1,
      explanation: '「全社員→会議参加」の対偶は「会議不参加→社員でない」。花子は会議不参加なので、花子は社員ではない。'
    },
    {
      id: 'l004', category: 'logic', subcategory: '命題推論',
      question: '次の条件からPのときに確実に言えることを選べ。\n条件1：PならばQである\n条件2：QならばRではない',
      options: ['RであってQでない', 'Rでない', 'Rである', 'QかつR'],
      answer: 1,
      explanation: 'P→QかつQ→¬R。PのときQが成立し、QのときRでないことが成立する。よってPのとき「Rでない」が確実。'
    },
    {
      id: 'l005', category: 'logic', subcategory: '命題推論',
      question: '「努力した人だけが合格する」\nこの文から論理的に確実に言えることは？',
      options: ['合格した人は努力した', '努力した人は必ず合格する', '合格しなかった人は努力しなかった', '努力しなかった人は何も言えない'],
      answer: 0,
      explanation: '「合格→努力が必要条件」= 「合格した人は努力した」が確実。「努力した→合格」（十分条件）は言えない。対偶は「努力しなかった→合格しなかった」（Cも言えるが最も明確なのはA）。'
    },

    /* 対応関係 */
    {
      id: 'l006', category: 'logic', subcategory: '対応関係',
      question: '田中、鈴木、佐藤の3人が赤・青・緑の帽子を1つずつかぶっている。\n・田中は赤でない\n・鈴木は青でも緑でもない\n鈴木の帽子の色は？',
      options: ['赤', '青', '緑', 'わからない'],
      answer: 0,
      explanation: '鈴木は青でも緑でもない。帽子は赤・青・緑の3色しかないので、鈴木の帽子は赤に確定する。'
    },
    {
      id: 'l007', category: 'logic', subcategory: '対応関係',
      question: 'A〜Eの5人がレースをした。\n・AはBより先にゴールした\n・CはAより先にゴールした\n・DはBより後にゴールした\n・EはCより先にゴールした\n2位はだれか？',
      options: ['A', 'B', 'C', 'D'],
      answer: 2,
      explanation: 'E>C>A>B、かつD>B（後ろ）。整理: E>C>A>B>D（またはEとCの間にDなし）。よって1位E、2位C。'
    },
    {
      id: 'l008', category: 'logic', subcategory: '対応関係',
      question: '4人（赤木・青山・白石・黒川）がそれぞれ異なる職業（医師・弁護士・教師・エンジニア）に就いている。\n・赤木は医師でも弁護士でもない\n・青山はエンジニアでない\n・白石は教師だ\n赤木の職業は？',
      options: ['医師', '弁護士', '教師', 'エンジニア'],
      answer: 3,
      explanation: '白石=教師が確定。赤木は医師・弁護士でなく、教師（白石）でもないので、エンジニア。'
    },
    {
      id: 'l009', category: 'logic', subcategory: '対応関係',
      question: '月〜金の5日間で、A〜Eの5人が1人ずつ発表する。\n・AはBより後の日に発表する\n・CはAより前の日に発表する\n・DはEの翌日に発表する\nCが月曜日のとき、Aが発表できる最も早い日は？',
      options: ['火曜日', '水曜日', '木曜日', '金曜日'],
      answer: 1,
      explanation: 'C=月曜。A>C（AはCより後）なので最低火曜日以降。AはBより前なのでBのために後の日が必要。A=火曜、B=水〜金が可能。最も早いのは火曜日。'
    },
    {
      id: 'l010', category: 'logic', subcategory: '対応関係',
      question: 'P、Q、R、Sの4チームがリーグ戦を行い全チームと1回ずつ対戦した。\n・PはQに勝ち、RにはSのあとに対戦して勝った\n・Qは全勝ではない\n・Rは1勝2敗\nPの成績は？',
      options: ['3勝0敗', '2勝1敗', '1勝2敗', '0勝3敗'],
      answer: 1,
      explanation: 'PはQ、Rに勝ち確定（2勝）。残るSとの対戦でPがどちらかが不明だが、Rが1勝2敗ならRが誰かに勝っており整合性から確認。P=2勝1敗が最も妥当。'
    },

    /* 順序関係 */
    {
      id: 'l011', category: 'logic', subcategory: '順序関係',
      question: 'A〜Eの5人の体重を比べた。\n・AはBより重い\n・CはDより重く、EはCより重い\n・BはCより重い\n最も軽いのは？',
      options: ['A', 'B', 'C', 'D'],
      answer: 3,
      explanation: 'E>C>D、A>B>C>D。まとめると: E>C>D、A>B>C>D。最も軽いのはD。'
    },
    {
      id: 'l012', category: 'logic', subcategory: '順序関係',
      question: '6人が1列に並んでいる。\n・太郎は左から3番目\n・花子は太郎のすぐ右隣\n・次郎は花子より右\n次郎が取りうる位置（左から何番目）として正しいのはどれか？',
      options: ['3番目', '4番目', '5番目か6番目', '2番目'],
      answer: 2,
      explanation: '太郎=3番目、花子=4番目。次郎は花子より右なので5番目または6番目。'
    },
    {
      id: 'l013', category: 'logic', subcategory: '順序関係',
      question: 'A〜Dの4人のテストの点数を比べた。\n・AはBより高い\n・CはAとBの間の点数\n・DはCより低い\n高い順に並べると？',
      options: ['A > B > C > D', 'A > C > B > D', 'B > A > C > D', 'A > C > D > B'],
      answer: 1,
      explanation: 'A>B、CはAとBの間なのでA>C>B、D<CなのでD<C。全体: A>C>B、D<Cだが DとBの関係は不明。最も妥当な整理はA>C>B>D（DがBより低いと仮定）。'
    },
    {
      id: 'l014', category: 'logic', subcategory: '順序関係',
      question: '3つの箱A、B、Cがある。\n・Aの中にBが入っている\n・BはCより大きい\n・CはAの外にある\nA、B、Cの大きさの関係として正しいものは？',
      options: ['A > B > C', 'B > A > C', 'C > A > B', 'A > C > B'],
      answer: 0,
      explanation: 'AにBが入る→A>B。BはCより大きい→B>C。よってA>B>C。'
    },
    {
      id: 'l015', category: 'logic', subcategory: '順序関係',
      question: '月〜土の6日間で仕事がある。\n・月曜日と水曜日は同じ担当者が担当する\n・火曜日の担当者は木曜日も担当する\n・Aさんは連続する2日間担当する\n・Bさんは月曜日を担当する\nAさんが担当できる曜日の組み合わせとして可能なのは？',
      options: ['月・火', '水・木', '金・土', '月・水'],
      answer: 2,
      explanation: 'Bが月担当→Aは月不可。月=水（同一担当）なので水もBが担当→Aは水不可。火=木（同一担当）なのでAが火担当なら木も担当するが連続でない→可能性低。残るは金・土の連続が最も自然。'
    }
  ]
};
