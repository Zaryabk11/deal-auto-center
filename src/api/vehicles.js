import axios from 'axios'

const FAKE_API_BASE = 'https://myfakeapi.com/api/cars'

// Curated Unsplash images per make
const CAR_IMAGES = {
  Mitsubishi: 'https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=600&q=80',
  Toyota: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80',
  Honda: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80',
  Ford: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=600&q=80',
  Chevrolet: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
  BMW: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
  Mercedes: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
  Audi: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80',
  Nissan: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80',
  Hyundai: 'https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=600&q=80',
  Kia: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=600&q=80',
  Volkswagen: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=80',
  Subaru: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=600&q=80',
  Mazda: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80',
  Jeep: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80',
  Tesla: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80',
  Dodge: 'https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=600&q=80',
  Lexus: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80',
  Porsche: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
  Pontiac: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80',
  Acura: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80',
  Infiniti: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80',
  Cadillac: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80',
  Buick: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
  Lincoln: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
  Volvo: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80',
  Jaguar: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
}

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80'

export const PAGE_SIZE = 12

function getImage(makeName) {
  if (!makeName) return DEFAULT_IMAGE
  const key = Object.keys(CAR_IMAGES).find((k) =>
    makeName.toLowerCase().includes(k.toLowerCase())
  )
  return CAR_IMAGES[key] || DEFAULT_IMAGE
}

function parsePrice(priceStr) {
  if (!priceStr) return 0
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0
}


let _cachedCars = null

async function getAllCars() {
  if (_cachedCars) return _cachedCars

  const res = await axios.get(`${FAKE_API_BASE}/`)
  const raw = res.data?.cars ?? []

  _cachedCars = raw.map((c) => ({
    id: c.id,
    make: c.car,
    model: c.car_model,
    name: `${c.car} ${c.car_model}`,
    year: c.car_model_year,
    color: c.car_color,
    vin: c.car_vin,
    price: parsePrice(c.price),
    available: c.availability,
    image: getImage(c.car),
  }))

  return _cachedCars
}

export async function fetchVehiclesPage(page, search = '', sort = 'name_asc') {
  const all = await getAllCars()

  // Filter
  let list = [...all]
  if (search.trim()) {
    const q = search.toLowerCase()
    list = list.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.color?.toLowerCase().includes(q) ||
        String(v.year).includes(q)
    )
  }

  // Sort
  const [field, dir] = sort.split('_')
  list.sort((a, b) => {
    const valA = field === 'price' ? a.price : a.name.toLowerCase()
    const valB = field === 'price' ? b.price : b.name.toLowerCase()
    if (valA < valB) return dir === 'asc' ? -1 : 1
    if (valA > valB) return dir === 'asc' ? 1 : -1
    return 0
  })

  const total = list.length
  const totalPages = Math.ceil(total / PAGE_SIZE)
  const start = (page - 1) * PAGE_SIZE
  const items = list.slice(start, start + PAGE_SIZE)

  return { items, total, totalPages }
}

export async function fetchAllMakes() {
  const all = await getAllCars()
  return [...new Set(all.map((c) => c.make))].sort()
}