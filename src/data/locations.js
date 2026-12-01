export const locations = {
  Punjab: {
    Lahore: ['Gulberg', 'DHA', 'Johar Town', 'Model Town', 'Bahria Town', 'Cantt'],
    Islamabad: ['F-7', 'F-8', 'G-9', 'G-11', 'Bahria Town', 'DHA'],
    Rawalpindi: ['Saddar', 'Bahria Town', 'Chaklala', 'Satellite Town'],
    Faisalabad: ['D Ground', 'People Colony', 'Madina Town', 'Gulberg'],
    Multan: ['Cantt', 'Gulgasht', 'Shah Rukn-e-Alam', 'Bosan Road'],
    Gujranwala: ['Satellite Town', 'Cantt', 'Model Town'],
  },
  Sindh: {
    Karachi: ['Clifton', 'DHA', 'Gulshan-e-Iqbal', 'North Nazimabad', 'PECHS', 'Bahadurabad'],
    Hyderabad: ['Latifabad', 'Qasimabad', 'Cantt'],
    Sukkur: ['Military Road', 'New Sukkur'],
  },
  KPK: {
    Peshawar: ['University Town', 'Hayatabad', 'Cantt', 'Saddar'],
    Abbottabad: ['Jinnahabad', 'Supply'],
    Mardan: ['Cantt', 'Sheikh Maltoon'],
  },
  Balochistan: {
    Quetta: ['Jinnah Road', 'Satellite Town', 'Cantt'],
    Gwadar: ['Marine Drive', 'Airport Road'],
  },
  'Gilgit-Baltistan': {
    Gilgit: ['Jutial', 'Airport Road'],
    Skardu: ['Satellite Town'],
  },
  AJK: {
    Muzaffarabad: ['Lower Chatter', 'Upper Chatter'],
    Mirpur: ['Sector F', 'Sector C'],
  },
}

export const provinces = Object.keys(locations)

export const getCities = (province) =>
  province && locations[province] ? Object.keys(locations[province]) : []

export const getAreas = (province, city) =>
  province && city && locations[province]?.[city] ? locations[province][city] : []
