import { useEffect, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import { ChevronRight, Maximize2 } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

type ServiceArea = {
  id: string
  county: string
  city: string
  cityCoordinates: [number, number]
  towns: string[]
}

// Reference points from gazetteer.org.uk
const serviceAreas: ServiceArea[] = [
  {
    id: 'hertfordshire',
    county: 'Hertfordshire',
    city: 'Hemel Hempstead',
    cityCoordinates: [51.758332, -0.471965],
    towns: ['Watford', 'Berkhamsted', 'Tring', 'St Albans', 'Potters Bar'],
  },
  {
    id: 'herefordshire',
    county: 'Herefordshire',
    city: 'Hereford',
    cityCoordinates: [52.055979, -2.7175498],
    towns: ['Bromyard', 'Ledbury'],
  },
  {
    id: 'worcestershire',
    county: 'Worcestershire',
    city: 'Worcester',
    cityCoordinates: [52.192897, -2.221105],
    towns: [],
  },
  {
    id: 'buckinghamshire-surrounding',
    county: 'Buckinghamshire & surrounding areas',
    city: 'Aylesbury',
    cityCoordinates: [51.816305, -0.812586],
    towns: [
      'Dunstable',
      'Luton',
      'Wendover',
      'Haddenham',
      'Waddesdon',
      'Brill',
    ],
  },
]
const bounds = serviceAreas.map((area) => area.cityCoordinates)
export default function ServiceAreaMap() {
  const elementRef = useRef<HTMLDivElement>(null)
  const focusMap = useRef<(id: string | null) => void>(() => {})
  const [selected, setSelected] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const element = elementRef.current!
    let disposed = false
    let map: Leaflet.Map | undefined
    let resize: ResizeObserver | undefined

    async function initialise() {
      const L = await import('leaflet')
      if (disposed) return
      const view = L.map(element, {
        dragging: !matchMedia('(pointer: coarse)').matches,
        scrollWheelZoom: false,
        zoomControl: false,
        zoomSnap: 0.25,
        minZoom: 6,
        maxZoom: 16,
        zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches,
      })
      map = view
      view.attributionControl.setPrefix(false)
      L.control.zoom({ position: 'bottomright' }).addTo(view)
      L.control.scale({ position: 'bottomleft', metric: false }).addTo(view)
      let loaded = false
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      })
        .on('loading', () => {
          loaded = false
        })
        .on('tileload', () => {
          loaded = true
          setFailed(false)
        })
        .on('load', () => setFailed(!loaded))
        .addTo(view)

      const pins = serviceAreas.map((area, index) => {
        const pin = L.marker(area.cityCoordinates, {
          title: area.city,
          alt: area.city,
          icon: L.divIcon({
            className: 'visit-pin',
            iconSize: [32, 40],
            iconAnchor: [16, 40],
            html: '<span>' + (index + 1) + '</span>',
          }),
        }).addTo(view)
        pin.on('click', () => {
          setSelected(area.id)
          focusMap.current(area.id)
        })
        pin.bindTooltip(area.city, {
          permanent: true,
          direction: index === 0 || index === 1 ? 'bottom' : 'top',
          offset: [0, index === 0 || index === 1 ? 4 : -43],
          className: 'visit-label',
        })
        return pin
      })

      let current: string | null = null
      function fit() {
        const area = serviceAreas.find((item) => item.id === current)
        if (area) view.setView(area.cityCoordinates, 11, { animate: false })
        else
          view.fitBounds(bounds, {
            paddingTopLeft: [36, 126],
            paddingBottomRight: [72, 72],
            maxZoom: 9,
            animate: false,
          })
      }
      focusMap.current = (id) => {
        current = id
        pins.forEach((pin, i) => {
          const active = serviceAreas[i].id === id
          pin.getElement()?.classList.toggle('chosen', active)
          pin.setZIndexOffset(active ? 1000 : 0)
        })
        fit()
      }
      fit()
      resize = new ResizeObserver(() => {
        view.invalidateSize()
        fit()
      })
      resize.observe(element)
      setReady(true)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        initialise().catch(() => {
          if (!disposed) setFailed(true)
        })
      },
      { rootMargin: '400px' },
    )
    observer.observe(element)
    return () => {
      disposed = true
      observer.disconnect()
      resize?.disconnect()
      map?.remove()
      focusMap.current = () => {}
    }
  }, [])

  useEffect(() => {
    focusMap.current(selected)
  }, [selected, ready])

  return (
    <section
      className="coverage section-pad"
      id="areas"
      aria-labelledby="areas-title"
    >
      <div className="container">
        <h2 id="areas-title">Home visit areas</h2>
        <p>
          Select a town to see it on the map. These pins are reference points
          for enquiries. Johnson needs your postcode to confirm whether we can
          visit your address.
        </p>
        <div className="directory">
          <div className="locations">
            {serviceAreas.map((area, i) => (
              <button
                type="button"
                key={area.id}
                aria-pressed={selected === area.id}
                onClick={() =>
                  selected === area.id
                    ? focusMap.current(selected)
                    : setSelected(area.id)
                }
              >
                <b>{i + 1}</b>
                <span>
                  <small>{area.county}</small>
                  <strong>{area.city}</strong>
                  {area.towns.join(' · ')}
                </span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="atlas">
            <div
              ref={elementRef}
              role="region"
              aria-label="Interactive home visit map"
            />
            <button
              type="button"
              onClick={() => {
                setSelected(null)
                focusMap.current(null)
              }}
            >
              <Maximize2 size={15} aria-hidden="true" /> Show all towns
            </button>
            {failed && (
              <p role="status">
                Map unavailable. Please use the town list to check locations.
              </p>
            )}
          </div>
        </div>
        <a className="quiet-link" href="#contact">
          Contact Johnson to check your postcode <ChevronRight size={17} />
        </a>
      </div>
    </section>
  )
}
