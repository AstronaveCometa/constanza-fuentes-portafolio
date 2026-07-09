import { createContext, useState } from 'react';

export const LanguageContext = createContext();

const strings = {
    espanol: {
        navbar: {
            inicio: 'Inicio',
            acerca: 'Acerca de',
            portafolio: 'Portafolio',
            contacto: 'Contacto'
        },
        home: {
            titulo: 'Profesora de Música & Etnomusicóloga'
        },
        about: {
            biografia: 'Biografía',
            parrafo1: 'Constanza Fuentes Landaeta es una investigadora chilena que cursa el tercer año de su doctorado en etnomusicología, donde es alumna de la Dra. Robin Moore. Es educadora musical, arreglista, compositora y etnomusicóloga especializada en el análisis y la notación de la cumbia chilena en la música popular. Constanza se graduó con honores de la Universidad Andrés Bello (Chile), donde obtuvo la licenciatura en educación musical. Además, posee un diploma en arreglos instrumentales y composición de música popular de la Escuela Moderna de Música (Chile), con mención honorífica. También obtuvo su maestría en musicología y educación musical en la Universitat Autònoma de Barcelona (España).',
            parrafo2: 'Constanza ha presentado su trabajo sobre la cumbia chilena en conferencias en la Asociación Internacional para el Estudio de la Música Popular – Rama Latinoamericana (2020), Society for Ethnomusicology 68th Annual Meeting (2023), III Congreso de Etnomusicología y I Foro Transdisciplinario de Música, Educación e Intervención Social de la FaM-UNAM (2023) y varias instituciones chilenas. Ha ganado diversos premios, como el Doctorado Becas Chile 2022 de la Agencia Nacional de Investigación y Desarrollo y el Fondo para el Fomento de la Música Nacional del Ministerio de las Culturas, las Artes y el Patrimonio de Chile, para publicar su primer libro titulado Cumbia Chilena: Registros y Partituras de Los Vikings 5, que será publicado en 2024 por la Editorial Universidad Alberto Hurtado. Además, Constanza ganó el primer premio en el concurso de composición dirigido por la Orquesta de la Universidad de Santiago (Orquesta USACH) con su obra Suite Chilena, que será interpretada en 2025 por esta destacada orquesta de Chile. Ella imparte el curso Introducción a la música en las culturas del mundo en la Universidad de Texas en Austin.'
        },
        portfolio: {
            titulo: 'Trabajo Académico y Creativo',
            item1: {
                titulo: 'Libro: Cumbia Chilena: Registros y Partituras de Los Vikings 5',
                descripcion: 'Publicación de investigación académica editada por la Editorial Universidad Alberto Hurtado (2024). Este proyecto recopila, por primera vez, un análisis crítico y musicológico junto con transcripciones de partituras de uno de los grupos musicales más icónicos de la música popular chilena. Proyecto financiado por el Fondo Nacional para el Desarrollo Musical.'
            },
            item2: {
                titulo: 'Composición Musical: Suite Chilena',
                descripcion: "Obra orquestal galardonada con el primer premio en el prestigioso concurso de composición de la Orquesta de la Universidad de Santiago, Chile (Orquesta USACH). La pieza rescata elementos de las tradiciones musicales folclóricas y populares del país, integrándolos en un formato sinfónico contemporáneo. Fue estrenada formalmente durante la temporada de conciertos 2025."
            },
            item3: {
                titulo: 'Conferencias y Enseñanza Internacional',
                descripcion: 'Presentación de investigaciones especializadas sobre la cumbia en foros globales de alto impacto, como el 68th Annual Meeting of the Society for Ethnomusicology (2023) y el Congreso de Etnomusicología de la UNAM. Paralelamente, desempeñando un rol docente en educación superior impartiendo el curso "Introducción a la música en las culturas del mundo" en The University of Texas at Austin.'
            }
        },
        contact: {
            titulo: 'Contacto',
            parrafo: 'Puedes ponerte en contacto para colaboraciones académicas, conferencias o proyectos musicales.'
        },
        cambioIdioma: {
            boton: 'English'
        }
    },
    ingles: {
        navbar: {
            inicio: 'Home',
            acerca: 'About',
            portafolio: 'Portfolio',
            contacto: 'Contact'
        },
        home: {
            titulo: 'Music Educator & Ethnomusicologist'
        },
        about: {
            biografia: 'Biography',
            parrafo1: 'Constanza Fuentes Landaeta is a Chilean scholar in her third year of Ph.D. in ethnomusicology, where she is a student of Dr. Robin Moore. She is a music educator, arrangement, composer, and ethnomusicologist specializing in Chilean cumbia analysis and notation in popular music. Constanza graduated with honors from the Universidad Andrés Bello (Chile), receiving a bachelor’s degree in music education. In addition, she holds a diploma in instrumental arrangements and composition of popular music at Escuela Moderna de Música (Chile), distinguished with unanimous excellence. She also obtained her master’s degree in musicology and music education at Universitat Autònoma de Barcelona (Spain).',
            parrafo2: 'Constanza has presented her work about Chilean cumbia at conferences at the International Association for the Study of Popular Music–Latin American Branch (2020), Society for Ethnomusicology 68th Annual Meeting (2023), III Congreso de Etnomusicología y I Foro Transdisciplinario de Música, Educación e Intervención Social de la FaM-UNAM (2023) and several Chilean institutions. She has won various awards, such as Doctorado Becas Chile 2022 by the National Agency for Research and Development and Fondo para el Fomento de la Música Nacional by the Ministry of Cultures, Arts and Patrimony in Chile, in order to publish her first book titled Cumbia Chilena: Registros y Partituras de Los Vikings 5, which will be published in 2024 by Editorial Universidad Alberto Hurtado. Additionally, Constanza won first prize in the composition competition led by the University of Santiago Orchestra (Orquesta USACH) with her work Suite Chilena, which will be performed in 2025 by this prominent orchestra in Chile. She teaches the course Introduction to Music in World Cultures in The University of Texas at Austin.'
        },
        portfolio: {
            titulo: 'Academic & Creative Work',
            item1: {
                titulo: 'Book: Cumbia Chilena: Registros y Partituras de Los Vikings 5',
                descripcion: 'Academic research publication edited by Editorial Universidad Alberto Hurtado (2024). This project compiles, for the first time, a critical and musicological analysis alongside sheet music transcriptions of one of the most iconic musical groups in Chilean popular music. Project funded by the National Music Development Fund.'
            },
            item2: {
                titulo: 'Musical Composition: Suite Chilena',
                descripcion: "Orchestral work awarded first prize in the prestigious composition competition of the University of Santiago, Chile Orchestra (Orquesta USACH). The piece retrieves elements of the country's folk and popular musical traditions, integrating them into a contemporary symphonic format. It was formally premiered during the 2025 concert season."
            },
            item3: {
                titulo: 'International Lectures and Teaching',
                descripcion: 'Presentation of specialized research on cumbia at high-impact global forums, such as the 68th Annual Meeting of the Society for Ethnomusicology (2023) and the UNAM Ethnomusicology Congress. Concurrently, fulfilling a higher education teaching role by lecturing the course \'Introduction to Music in World Cultures\' at The University of Texas at Austin.'
            }
        },
        contact: {
            titulo: 'Contact',
            parrafo: 'You can reach out for academic collaborations, lectures, or musical projects.'
        },
        cambioIdioma: {
            boton: 'Español'
        }
    }

}

const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('espanol');

    return (
        <LanguageContext.Provider value={{ language, setLanguage, strings }}>
            {children}
        </LanguageContext.Provider>
    );
};
export default LanguageProvider;