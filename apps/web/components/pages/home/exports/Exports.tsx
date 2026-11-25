"use client"
import Fade from '@/components/animations/Fade'
import Container from '@/components/layout/Container'
import Section from '@/components/layout/Section'
import { EyeBrow } from '@/components/shared/SectionHeader'
import { exportCountries, type ExportCountry } from '@/constants/export_countries'
import { useGlobe } from '@/contexts/GlobeContext'
import { useTranslations } from 'next-intl'
import Globe from './Globe'

const highlightedCountries = exportCountries.map((country: ExportCountry) => country.name)
type CountryCardProps = {
    country: ExportCountry;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}
const CountryCard = ({ country, onMouseEnter, onMouseLeave }: CountryCardProps) => {
    return (
        <Fade>
            <div
                className='group relative flex items-center gap-3 cursor-pointer'
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                {/* Flag ring + glow */}
                <div className='w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/10'>
                    <country.flag className='w-full h-full object-cover' />
                </div>

                {/* Country name */}
                <span
                    className='text-sm font-medium tracking-[0.18em] capitalize text-gray-600 group-hover:text-primary transition-colors duration-300 text-center leading-tight'
                >
                    {country.alias ? country.alias : country.name}
                </span>
            </div>
        </Fade>
    )
}

const Exports = () => {
    const t = useTranslations('Exports');
    const { selectedCountry, setSelectedCountry } = useGlobe()
    return (
        <Section className='bg-white'>


            <div className='absolute inset-0 mt-52 w-[screen] h-screen z-0'>

                <Globe highlightedCountries={highlightedCountries} className='scale-98' selectedCountry={selectedCountry} />
            </div>

            {/* <Container className='relative z-2'> */}
            <div className="w-max mx-auto space-y-2">

                <EyeBrow>{t('eyebrow')}</EyeBrow>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-[#1a2845] max-w-xl leading-[1.12]">
                    {t('heading')}
                </h2>

            </div>

            {/* </Container> */}
            {/* countries grid */}
            <div className="bg-white mt-[84dvh] relative">
                <div className='absolute  inset-0  -translate-y-100  w-full  h-100  bg-linear-to-b  from-transparent  to-white pointer-events-none' />

                <Container className="p-8 rounded-md  space-y-8 z-100 relative">
                    <h3 className="text-3xl font-semibold">{t('countriesHeading')}</h3>
                    <div className='grid grid-cols-4 gap-6'>
                        {
                            exportCountries.map((country: ExportCountry) => (
                                <CountryCard
                                    key={country.name}
                                    country={country}
                                    onMouseEnter={() => setSelectedCountry(country.name)}
                                    onMouseLeave={() => setSelectedCountry(null)}
                                />
                            ))
                        }
                    </div>
                </Container>
            </div>
        </Section>
    )
}

export default Exports