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
                <div className='w-8 h-8 shrink-0 rounded-full overflow-hidden ring-2 ring-white/10'>
                    <country.flag className='w-full h-full object-cover' />
                </div>

                {/* Country name */}
                <span
                    className='min-w-0 text-sm font-medium tracking-wide sm:tracking-[0.18em] capitalize text-gray-600 group-hover:text-primary transition-colors duration-300 leading-tight'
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


            <div className='absolute inset-x-0 top-0 mt-44 md:mt-52 h-[62svh] md:h-screen z-0'>

                <Globe highlightedCountries={highlightedCountries} className='scale-98' selectedCountry={selectedCountry} />
            </div>

            {/* <Container className='relative z-2'> */}
            <div className="relative w-fit max-w-[90%] mx-auto space-y-2">

                <EyeBrow>{t('eyebrow')}</EyeBrow>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-[#1a2845] max-w-xl leading-[1.12]">
                    {t('heading')}
                </h2>

            </div>

            {/* </Container> */}
            {/* countries grid */}
            <div className="bg-white mt-[50svh] md:mt-[84dvh] relative">
                <div className='absolute inset-0 -translate-y-24 h-24 md:-translate-y-100 md:h-100 w-full bg-linear-to-b from-transparent to-white pointer-events-none' />

                <Container className="py-8 sm:p-8 rounded-md space-y-6 sm:space-y-8 z-100 relative">
                    <h3 className="text-2xl sm:text-3xl font-semibold">{t('countriesHeading')}</h3>
                    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 sm:gap-6'>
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