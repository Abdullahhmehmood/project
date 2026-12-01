const u = (id, w = 1200, h = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const siteImages = {
  hero: u('photo-1523240795612-9a054b0db644', 1600, 1000),
  heroSide: u('photo-1577896851217-fdb795c4b6c2', 900, 1100),
  classroom: u('photo-1509062522246-3755977927d7', 1200, 800),
  tutoring: u('photo-1427504490302-d0e5e5e7e9b1', 1200, 800),
  becomeTeacher: u('photo-1524178232363-1fb2b075b655', 1400, 900),
  about: u('photo-1524178232363-1fb2b075b655', 1200, 800),
  howSearch: u('photo-1434030216411-0b793f4b4173', 800, 600),
  howExplore: u('photo-1454165804606-c3d57bc86b40', 800, 600),
  howContact: u('photo-1516321318423-f06f85e504b3', 800, 600),
  subscription: u('photo-1606761568499-6d2451b23c66', 1200, 800),
  pattern:
    'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1600&q=60',
}

export const categoryImages = {
  academic: u('photo-1456513080700-8f96e3bfb6d5', 800, 500),
  it: u('photo-1516321318423-f06f85e504b3', 800, 500),
  languages: u('photo-1546410531-bb4caa6b424d', 800, 500),
  arts: u('photo-1460661419201-fd4cecdf8a8b', 800, 500),
  vocational: u('photo-1552664730-d307ca884978', 800, 500),
  fitness: u('photo-1571019614242-c5c5dee9f50b', 800, 500),
}

/** Professional portrait photos for teacher profiles */
export const teacherPhotos = {
  t1: u('photo-1573496359142-b8d87734a5a2', 600, 600),
  t2: u('photo-1560250097-0b93528c311a', 600, 600),
  t3: u('photo-1580489944761-15a19d654956', 600, 600),
  t4: u('photo-1472099645785-5658abf4ff4e', 600, 600),
  t5: u('photo-1594744803329-e58b31de8bf5', 600, 600),
  t6: u('photo-1519085360753-af0119f7cbe7', 600, 600),
  t7: u('photo-1544005313-94ddf0286df2', 600, 600),
  t8: u('photo-1506794778202-cad84cf45f1d', 600, 600),
  t9: u('photo-1438761681033-6461ffad8d80', 600, 600),
  t10: u('photo-1507003211169-0a1dd7228f2d', 600, 600),
  t11: u('photo-1487412720507-e7ab37603c6f', 600, 600),
  t12: u('photo-1500648767791-00dcc994a43e', 600, 600),
  t13: u('photo-1534528741775-53994a69daeb', 600, 600),
  t14: u('photo-1463453091185-61582044d556', 600, 600),
  t15: u('photo-1551836022-d5d88e9218df', 600, 600),
}

export const testimonialPhotos = {
  1: u('photo-1494790108377-be9c29b29330', 200, 200),
  2: u('photo-1500648767791-00dcc994a43e', 200, 200),
  3: u('photo-1573497019940-1c28c88b4f3e', 200, 200),
}

export const fallbackAvatar = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2457D6&color=fff&size=256&bold=true`
