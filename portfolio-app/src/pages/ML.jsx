import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { motion } from "framer-motion";
import github from "../assets/images/github-icon.jpg";

// The Superstore dataset
import superstore1 from "../assets/images/AI/superstore_model_1.png"
import superstore2 from "../assets/images/AI/superstore_model_2.png"
import superstore3 from "../assets/images/AI/superstore_model_3.png"
import superstore from "../assets/Videos/AI/Superstore_dataset.mp4"

function ML() {

    const projects = [
            {
                title: "The Superstore predictive model",
                desc: "A model that predicts profits based on various features such as customer demographic and region",
                link: "https://github.com/Nathi774-dev/Nathi774-dev/tree/AI%2FML/first_ml_project",
                tech: ["Python", "Pandas", "Matplotlib", "Scikit-Learn", "Numpy"],
                video: superstore,
                gallery: [superstore1, superstore2, superstore3]
            }
        ]

    return (
        <>
            <NavBar/>

            <div className='bg-black text-white min-h-screen pt-28 px-6'>
            
                {/* Hero */}
                <section className='max-w-7xl mx-auto py-20 text-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className='text-cyan-400 text-lg mb-3'>
                            Machine Learning & Data Science
                        </p>

                        <h1 className='text-5xl md:text-7xl font-bold mb-6'>
                            My first ML projects
                        </h1>
                        <p className='text-gray-400 max-w-3xl mx-auto text-lg'>
                            These are the projects that I have cleaned and prepared for 
                            training models. One of the models that I made are used commercially.
                            I mainly do ML workflows and Data science services.
                        </p>


                    </motion.div>
                </section>

                {/* Projects */}
                <section className='max-w-7xl mx-auto pb-24 space-y-16'>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            transition={{ duration: 0.6 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className='bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 transition'
                        >
                            {/* Video preview */}
                            <video
                                src={project.video}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className='w-full h-[280px] md:h-[280px] object-cover'
                            />

                            {/* Content */}
                            <div className='p-8'>
                                {/* The title */}
                                <h2 className='text-3xl md:text-4xl font-bold mb-4'>
                                    {project.title}
                                </h2>

                                {/* Description */}
                                <p className='text-gray-400 leading-relaxed mb-6 text-lg'>
                                    {project.desc}
                                </p>

                                {/* Tech stack */}
                                <div className='flex flex-wrap gap-3 mb-8'>
                                    {project.tech.map((item, idx) => (
                                        <span
                                            key={idx}
                                            className='bg-black border border-white/10 px-4 py-2 rounded-full text-sm text-gray-300'
                                        >{item}</span>
                                    ))}
                                </div>

                                {/* Scrolling style gallery */}
                                <div className='mb-8'>
                                    <p className='text-cyan-400 mb-4 font-semibold'>
                                        Screenshots
                                    </p>

                                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                                        {project.gallery.map((pic, idx) => (
                                            <img 
                                                src={pic}
                                                key={idx}
                                                alt={`${project.title} screenshot`}
                                                className='rounded-2xl h-32 md:h-44 w-full object-cover border border-white/10 hover:scale-105 transition'
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className='flex flex-wrap gap-4'>
                                    <a
                                        href={project.link}
                                        target='_blank'
                                        rel='noreferrer'
                                        className='bg-cyan-400 hover:bg-cyan-400 text-black px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition'
                                    >
                                        <img 
                                        src={github}
                                        className='w-10 h-10 object-contain'
                                        />
                                        <span>View on GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </section>
            </div>

            <Footer />
        </>
    )
}

export default ML;