/**
 * 菜品数据（课程作业使用静态 mock 数据）
 * 实际项目中应由后端接口返回，这里集中管理方便页面直接引用
 */
export const categories = ['全部', '热菜', '汤羹', '主食', '甜品饮品']

const IMG = 'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point'

export const dishes = [
  {
    id: 'shuizhuyu',
    name: '招牌水煮鱼',
    en: 'Boiled Fish in Chili Oil',
    category: '热菜',
    price: 68,
    oldPrice: 78,
    spicy: 3,
    rating: 4.9,
    sold: 1268,
    signature: true,
    tags: ['本店招牌', '巴蜀花椒'],
    desc: '选用三斤左右的鲜活草鱼，片成薄片后用蛋清与红薯粉上浆，滚油泼在干辣椒与青花椒上，麻辣鲜香一瞬间被激发出来。鱼片嫩得能抖，汤底可以留着拌面。',
    ingredients: ['草鱼', '青花椒', '二荆条辣椒', '黄豆芽', '豆瓣酱'],
    image: `${IMG}/EXlbbORBwoLqlGxbD99ccKdXnAg`
  },
  {
    id: 'mapo',
    name: '麻婆豆腐',
    en: 'Mapo Tofu',
    category: '热菜',
    price: 28,
    oldPrice: null,
    spicy: 2,
    rating: 4.8,
    sold: 986,
    signature: true,
    tags: ['经典川菜', '下饭'],
    desc: '嫩豆腐切成一寸见方，先用盐水养着，郫县豆瓣与豆豉炒出红油，起锅前三次勾薄芡，最后撒现磨花椒面。麻、辣、烫、香、酥、嫩、鲜、活，八字占了六个。',
    ingredients: ['内酯豆腐', '牛肉臊子', '郫县豆瓣', '汉源花椒', '蒜苗'],
    image: `${IMG}/EQYAbhXVMoxLfbxPYLkc2tQznfc`
  },
  {
    id: 'huiguorou',
    name: '蒜苗回锅肉',
    en: 'Twice-cooked Pork',
    category: '热菜',
    price: 42,
    oldPrice: null,
    spicy: 1,
    rating: 4.7,
    sold: 742,
    signature: false,
    tags: ['家常味', '肥而不腻'],
    desc: '二刀肉先煮后切片，下锅煸出灯盏窝，加郫县豆瓣与甜面酱炒香，最后下蒜苗段断生即起。肉片边缘微卷，油脂被逼出来，配一碗米饭刚刚好。',
    ingredients: ['二刀肉', '蒜苗', '郫县豆瓣', '甜面酱', '生姜'],
    image: `${IMG}/VpBfbPBc2ocRfCxicVXcqJaAnRU`
  },
  {
    id: 'gongbao',
    name: '宫保鸡丁',
    en: 'Kung Pao Chicken',
    category: '热菜',
    price: 38,
    oldPrice: null,
    spicy: 2,
    rating: 4.8,
    sold: 854,
    signature: true,
    tags: ['糊辣荔枝味', '花生脆'],
    desc: '鸡腿肉去骨切丁，用糖、醋、酱油调成荔枝味的碗汁。干辣椒与花椒炝出糊辣香，鸡丁滑熟后倒入碗汁，最后撒一把炸香的去皮花生米，甜酸里带一点辣。',
    ingredients: ['鸡腿肉', '油酥花生', '干辣椒', '花椒', '大葱'],
    image: `${IMG}/IZcKbsbf1o3r3cxQLUlc8mccnBf`
  },
  {
    id: 'sijidou',
    name: '干煸四季豆',
    en: 'Dry-fried Green Beans',
    category: '热菜',
    price: 26,
    oldPrice: null,
    spicy: 1,
    rating: 4.6,
    sold: 688,
    signature: false,
    tags: ['锅气足', '下饭'],
    desc: '四季豆先过油煸到表皮起皱，再与肉末、芽菜、干辣椒一同回锅炒香。豆荚外焦里嫩，嚼起来有股干香，油不多但对米饭很危险。',
    ingredients: ['四季豆', '猪肉末', '宜宾芽菜', '干辣椒', '蒜末'],
    image: `${IMG}/RaApbXuX2o4cVixZK5McPSpznJh`
  },
  {
    id: 'fanqie',
    name: '番茄牛腩汤',
    en: 'Tomato Beef Brisket Soup',
    category: '汤羹',
    price: 36,
    oldPrice: null,
    spicy: 0,
    rating: 4.9,
    sold: 620,
    signature: true,
    tags: ['不辣', '慢炖3小时'],
    desc: '牛腩冷水下锅焯净血沫，与炒出沙的番茄一起小火慢炖三小时，起锅前加白萝卜块再煨二十分钟。汤色红亮，酸甜开胃，是辣菜之外最受欢迎的一锅。',
    ingredients: ['牛腩', '沙瓤番茄', '白萝卜', '洋葱', '香叶'],
    image: `${IMG}/CYVHbhJjDouLNex7AFFczEElnvg`
  },
  {
    id: 'tihuatang',
    name: '老妈蹄花汤',
    en: 'Pig Trotter Soup',
    category: '汤羹',
    price: 48,
    oldPrice: null,
    spicy: 0,
    rating: 4.8,
    sold: 465,
    signature: false,
    tags: ['不辣', '炖至脱骨'],
    desc: '猪前蹄燎毛后焯水，与白芸豆、姜片一起炖足四个小时，汤色奶白，蹄花一抿脱骨。配一碟红油蘸水，吃辣的和不吃辣的都能照顾到。',
    ingredients: ['猪前蹄', '白芸豆', '老姜', '当归', '小葱'],
    image: `${IMG}/QTpHbIHdoo4b5Lx9cgcc1zPbnce`
  },
  {
    id: 'suanlafen',
    name: '川味酸辣粉',
    en: 'Hot and Sour Sweet Potato Noodles',
    category: '主食',
    price: 18,
    oldPrice: 22,
    spicy: 2,
    rating: 4.7,
    sold: 1530,
    signature: false,
    tags: ['一人食', '酸辣开胃'],
    desc: '手工红薯粉提前泡发，用高汤烫软，碗底调红油、香醋、蒜水与酥黄豆，浇上热汤后撒花生碎与香菜。吸溜一口，酸得清醒，辣得过瘾。',
    ingredients: ['手工红薯粉', '酥黄豆', '油酥花生', '保宁醋', '红油'],
    image: `${IMG}/GeCLbAPPZoObFyxWflDciLZunUg`
  },
  {
    id: 'dandanmian',
    name: '川味担担面',
    en: 'Dan Dan Noodles',
    category: '主食',
    price: 22,
    oldPrice: null,
    spicy: 2,
    rating: 4.7,
    sold: 1120,
    signature: false,
    tags: ['经典面食', '干拌'],
    desc: '细面煮到断生即捞，碗底是芝麻酱、红油、花椒面与芽菜肉臊。拌开之后每根面都挂着酱，最后撒花生碎，干香麻辣。',
    ingredients: ['细水面', '芝麻酱', '芽菜肉臊', '红油', '花生碎'],
    image: `${IMG}/CK7xbGx7Yo22EdxidjFcRAAynbf`
  },
  {
    id: 'ciba',
    name: '红糖糍粑',
    en: 'Brown Sugar Rice Cake',
    category: '甜品饮品',
    price: 16,
    oldPrice: null,
    spicy: 0,
    rating: 4.8,
    sold: 905,
    signature: false,
    tags: ['解辣甜品', '现炸'],
    desc: '糯米糍粑现点现炸，外壳微脆、内里拉丝，浇上熬到挂旗的老红糖浆，最后撒一层炒香的黄豆面。吃完辣的来两块，舌尖立刻缓过来。',
    ingredients: ['糯米糍粑', '老红糖', '黄豆面', '熟芝麻'],
    image: `${IMG}/S7OjbsdQ0o13qrxCaNRcRhNQnOe`
  },
  {
    id: 'tangyuan',
    name: '桂花醪糟汤圆',
    en: 'Osmanthus Rice Wine Dumplings',
    category: '甜品饮品',
    price: 14,
    oldPrice: null,
    spicy: 0,
    rating: 4.8,
    sold: 760,
    signature: false,
    tags: ['温热', '酒香'],
    desc: '自家酿的醪糟煮开，下小颗黑芝麻汤圆，起锅前撒一撮干桂花。米酒的甜和桂花的香混在一起，冬天喝完一碗从胃里暖到指尖。',
    ingredients: ['糯米醪糟', '黑芝麻汤圆', '干桂花', '冰糖'],
    image: `${IMG}/AuNmbkg2ronkKXxjOeBc8qiGnAd`
  },
  {
    id: 'suanmeitang',
    name: '冰镇酸梅汤',
    en: 'Chilled Plum Drink',
    category: '甜品饮品',
    price: 12,
    oldPrice: null,
    spicy: 0,
    rating: 4.9,
    sold: 1620,
    signature: true,
    tags: ['冰镇', '解辣神器'],
    desc: '乌梅、山楂、陈皮、甘草与桂花一同熬煮，放凉后冷藏一夜。不勾兑香精，颜色是药食同源的深紫红，配麻辣菜是最好的搭档。',
    ingredients: ['乌梅', '山楂', '陈皮', '甘草', '干桂花'],
    image: `${IMG}/U0rMbHluyofKRFxsUmbcn61cnhe`
  }
]

/** 首页招牌推荐 */
export const signatureDishes = dishes.filter((dish) => dish.signature).slice(0, 4)

export function findDishById(id) {
  return dishes.find((dish) => dish.id === id)
}
