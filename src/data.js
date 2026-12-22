export const people = [
  'Maya Chen',
  'Daniel Lee',
  'Aisha Rahman',
  'Wei Tan',
  'Sofia Lim',
  'Ryan Wong',
  'Priya Nair',
  'Jun Park',
  'Nina Patel',
  'Ethan Lin',
  'Alex Koh',
  'Amira Lee',
]
export const cats = [
  'Dining|餐饮',
  'Transport|交通',
  'Facilities|园区设施',
  'Workspace|办公环境',
  'Housing|住宿',
  'Wellbeing|员工生活',
]
export const states = [
  'Pending|待处理',
  'In progress|处理中',
  'Replied|已回复',
  'Awaiting rating|待评价',
  'Rated|已评价',
]
export const sites = ['Kuala Lumpur', 'Penang', 'Johor']
export const parks = [
  'Central Campus|中心园区',
  'Garden Campus|花园园区',
  'Harbour Campus|海港园区',
  'Island Campus|海岛园区',
  'South Campus|南区',
  'Lake Campus|湖畔园区',
]
export function buildings(park) {
  return [
    'Block ' + String.fromCharCode(65 + park * 2),
    'Block ' + String.fromCharCode(66 + park * 2),
    'Residence ' + (park + 1),
  ]
}
export const topics = [
  [
    0,
    'More vegetarian options in the cafeteria|希望食堂增加素食选择',
    'Could we add a few more plant-based dishes to the lunch menu? The current options tend to repeat throughout the week.|午餐能多提供几种植物性菜品吗？现在一周里经常重复供应同样的几道菜。',
    'We are adding a rotating vegetarian menu at the garden counter next Monday.|下周一开始，花园餐厅会轮换推出素食菜单。',
  ],
  [
    1,
    'Extend the evening shuttle service|建议延长晚间班车运营时间',
    'The last shuttle leaves at 7 PM. An extra trip at 8:30 PM would help those of us who work late or stay for evening activities.|末班车晚上七点出发，建议八点半增加一班，方便加班和参加晚间活动的同事。',
    'An 8:30 PM shuttle will run on a trial basis for two weeks.|我们会试运行两周晚上八点半的班车。',
  ],
  [
    3,
    'Quiet zones for focused work|设置安静的专注办公区',
    'The open office gets noisy in the afternoon. Could we turn a few of the small meeting rooms into bookable quiet spaces?|开放办公区下午有点吵，能否将几间小会议室改成可预约的安静办公空间？',
    'Two rooms on level 3 are now available for quiet work.|三楼已开放两间专注办公室。',
  ],
  [
    2,
    'Covered bicycle parking near the main entrance|正门附近增设带顶棚的自行车位',
    'There is space beside the security desk for a small shelter. It would keep our bikes dry during the rainy season.|保安亭旁还有空地，能否增加雨棚，方便雨季停放自行车？',
    'The new bicycle shelter will open by the end of the month.|新的自行车棚将在月底前启用。',
  ],
  [
    4,
    'Laundry room availability on weekends|周末洗衣房开放情况',
    'There is a long wait on Sundays. Could we open the second laundry room on weekends too?|星期日排队洗衣时间太长，希望周末开放第二间洗衣房。',
    'The second room will open from 8 AM on weekends.|第二间洗衣房周末早上八点开放。',
  ],
  [
    5,
    'Start a lunchtime walking club|组织午休健走活动',
    'Would anyone be interested in a short group walk after lunch? The lake trail takes about twenty minutes.|大家有兴趣午餐后一起散步吗？环湖小路走一圈大概二十分钟。',
    'Meet at the lobby on Wednesdays for a guided walk.|每周三可以到大厅集合参加健走。',
  ],
  [
    2,
    'Add water refill stations on level four|四楼增加饮水机',
    'Could we install a drinking water station near the lift? The closest one is on the other side of the building.|电梯附近能否安装一台饮水机？最近的一台在楼的另一侧。',
    'A refill station is now open by the east lift.|东侧电梯旁的饮水机已投入使用。',
  ],
  [
    3,
    'Better lighting at shared desks|改善共享工位的照明',
    'Several desks along the back wall are quite dark after 4 PM. Adjustable lamps would make a big difference.|靠后墙的工位下午四点后很暗，希望配备可调节的台灯。',
    'Desk lamps can be collected from reception.|可以到前台领取台灯。',
  ],
  [
    0,
    'Label common allergens on the menu|菜单增加过敏原标识',
    'It would be useful to identify dishes with nuts, dairy or eggs before joining the queue.|希望排队前就能知道哪些菜品含有坚果、牛奶或者鸡蛋。',
    'Ingredient cards are available at the counter.|窗口已提供配料卡。',
  ],
  [
    1,
    'A second stop for the morning bus|早班车增设停靠点',
    'The walk from the north entrance takes fifteen minutes. A stop near the library would help on rainy days.|从北门走过来要十五分钟，希望早班车在图书馆附近增加停靠点。',
    'The next route update includes the library stop.|下次线路更新将增加图书馆站。',
  ],
  [
    5,
    'Weekend badminton court bookings|开放周末羽毛球场地预约',
    'Can we reserve the courts for Saturday mornings? A few teams would love to play together.|周六早上可以预约球场吗？几个团队想一起打球。',
    'Saturday slots are now available at reception.|前台已经可以预约周六的场地。',
  ],
  [
    4,
    'Parcel lockers for the residence halls|宿舍增加快递柜',
    'Some parcels arrive before we finish work. Lockers by the lobby would let us collect them later.|一些快递在下班前送达，建议在大厅边增设快递柜，方便晚点取件。',
    'Lockers will be installed next to the mail room.|收发室旁边将安装快递柜。',
  ],
  [
    3,
    'More power outlets in shared spaces|共享空间增加插座',
    'A few extra power outlets by the sofa area would help during group discussions.|建议沙发区多装几个电源插座，方便小组讨论时使用。',
    'Power strips have been installed under the tables.|桌下已经安装插排。',
  ],
  [
    2,
    'Signage for accessible entrances|增加无障碍入口指引',
    'Visitors often miss the ramp on the west side. Can we add directions at the main entrance?|访客经常找不到西侧的坡道，能在正门增加指引吗？',
    'Signs are now in place near the main door.|正门附近已安装标识。',
  ],
  [
    0,
    'Keep breakfast open a little longer|早餐延长供应时间',
    'Could the breakfast counter stay open until 9:30 for colleagues starting the later shift?|希望早餐窗口开放到九点半，方便晚班同事。',
    'Breakfast now runs until 9:30 AM.|早餐供应已延长到九点半。',
  ],
  [
    1,
    'Display real-time shuttle arrival times|显示班车实时到站时间',
    'A screen at the lobby would help us decide when to leave for the bus stop.|大厅放一块到站显示屏可以帮助大家决定什么时候出发去车站。',
    'Arrival times are shown on the lobby screen.|大厅屏幕现在会显示到站时间。',
  ],
  [
    4,
    'Add reading lights in the common room|宿舍活动室增加阅读灯',
    'We use the common room for evening study sessions. Could we add reading lights near the windows?|我们晚上在活动室学习，希望靠窗增加阅读灯。',
    'The new reading lamps are ready to use.|新阅读灯已可使用。',
  ],
  [
    5,
    'Organise a book exchange|组织图书交换',
    'Could we set up a book exchange shelf by the coffee machine? I have a few titles to share.|咖啡机旁可以设立图书交换架吗？我有几本书想分享。',
    'A shelf is available in the lounge.|休息区已设置书架。',
  ],
]
export const COUNT = 120000
export const day = 86400000
function hash(x) {
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b)
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b)
  return (x ^ (x >>> 16)) >>> 0
}
export function seed(i, now) {
  const a = hash(i + 31),
    b = hash(i + 100001),
    t = i < 18 ? i : (i * 7 + Math.floor(i / 18) * 3) % topics.length
  const [cat, topic, body, response] = topics[t]
  const title =
    i < 18
      ? topic
      : topic
          .split('|')
          .map(
            (s, j) =>
              s + ' · ' + (j ? '第 ' + (1 + ((a >>> 18) % 12)) + ' 区' : 'Zone ' + (1 + ((a >>> 18) % 12))),
          )
          .join('|')
  const park = i < 3 ? i : b % parks.length,
    month = Math.floor(i / 10000)
  const state =
    [1, 2, 0, 4, 1, 3, 2, 0, 4, 1][i] ??
    (b % 1000 < [810, 910, 690, 850, 760, 900, 870, 750, 880, 690, 810, 900][month] ? 4 : (a >>> 8) % 4)
  const p = (a >>> 10) % 100
  const good = [63, 52, 31, 55, 9, 61, 46, 67, 45, 58, 23, 60][month] + [5, -4, 2, -6, 3, 0][park]
  const stars =
    state === 4
      ? p < good
        ? 5
        : p < good + Math.floor((100 - good) * 0.59)
          ? 4
          : p < 89
            ? 3
            : p < 96
              ? 2
              : 1
      : 0
  return {
    id: COUNT - i,
    title,
    body,
    response,
    cat,
    park,
    building: buildings(park)[a % 3],
    state,
    stars,
    time: now - ([5, 18, 42, 65, 113, 142, 192, 248, 303, 380][i] ?? 410 + (i - 10) * 4.35) * 60000,
    person: [5, 6, 7, 8, 9].includes(i) ? 0 : i < 5 ? i + 1 : 1 + ((b >>> 9) % 11),
    anon: i === 3 || (i > 10 && a % 9 === 0),
    votes: [24, 18, 11, 35, 9][i] ?? (a >>> 14) % 93,
    thread: [8, 5, 3, 7, 1][i] ?? (b >>> 3) % 7,
  }
}
export function transition(row, action, stars, note = '') {
  if (row.person !== 0) throw Error('owner')
  if (action === 'confirm' && row.state === 2) return { ...row, state: 3 }
  if (
    action === 'rate' &&
    row.state === 3 &&
    Number.isInteger(stars) &&
    stars >= 1 &&
    stars <= 5 &&
    (stars >= 3 || note.trim())
  )
    return { ...row, state: 4, stars, note: note.trim() }
  throw Error('invalid transition')
}
export function matches(row, q) {
  if (
    (q.cat != null && q.cat !== '' && row.cat !== +q.cat) ||
    (q.state != null && q.state !== '' && row.state !== +q.state) ||
    (q.park != null && q.park !== '' && row.park !== +q.park)
  )
    return false
  if ((q.from && row.time < +q.from) || (q.to && row.time >= +q.to)) return false
  return (
    !q.key ||
    [row.title, row.body, String(row.id)].some((x) => x.toLowerCase().includes(q.key.trim().toLowerCase()))
  )
}
export function distribution(rows) {
  const counts = [0, 0, 0, 0, 0]
  for (const r of rows) if (r.stars) counts[5 - r.stars]++
  const n = counts.reduce((a, b) => a + b, 0)
  return {
    counts,
    n,
    avg: n ? (counts.reduce((a, b, i) => a + b * (5 - i), 0) / n).toFixed(2) : '—',
    pct: counts.map((x) => (n ? ((x * 100) / n).toFixed(1) : '0')),
  }
}
export function debounce(fn, ms) {
  let id
  const f = (...args) => {
    clearTimeout(id)
    id = setTimeout(() => fn(...args), ms)
  }
  f.cancel = () => clearTimeout(id)
  return f
}
export function throttle(fn, ms) {
  let id
  const f = () => {
    id ??= setTimeout(() => {
      id = null
      fn()
    }, ms)
  }
  f.cancel = () => clearTimeout(id)
  return f
}
