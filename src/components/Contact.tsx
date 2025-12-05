export default function Contact() {
    return (
        <section id="contact" className="bg-blue-900 py-32 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-5xl font-bold mb-10">Contact Us</h2>
                <p className="text-xl mb-16 max-w-3xl mx-auto text-blue-100 font-light">
                    Ready to start your project? Whether you need a custom solution or just want to say hello, we are here to help.
                </p>
                <div className="flex flex-col md:flex-row flex-wrap justify-center items-stretch gap-8">
                    {/* Card Component */}
                    {['Email Us', 'Call Us', 'Visit Us'].map((title, i) => (
                        <div key={i} className="flex-1 min-w-[280px] max-w-[350px] bg-white text-slate-900 p-10 rounded-[2rem] shadow-xl
            transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between group">
                            <div>
                                <h3 className="text-2xl font-bold mb-4 text-blue-900 group-hover:text-blue-700 transition-colors">{title}</h3>
                                <p className="text-lg text-slate-500 font-medium">
                                    {i === 0 && "info@foilco.com"}
                                    {i === 1 && "+1 (555) 123-4567"}
                                    {i === 2 && "123 Foil Road, Innovation City"}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}