import SectionTitle from '../SectionTitle/SectionTitle';
import Container from '../Container/Container'
import { FaBatteryFull, FaHeartbeat, FaClock } from 'react-icons/fa';

const benefits = [
    { icon: <FaBatteryFull />, title: "Increase Energy Levels", text: "Semper nisi. Aenean vulputate eleifend tellus consequat vitae, eleifend ac, enim." },
    { icon: <FaHeartbeat />, title: "Reduce Risk of Chronic Diseases", text: "Semper nisi. Aenean vulputate eleifend tellus consequat vitae, eleifend ac, enim." },
    { icon: <FaClock />, title: "Delay Signs of Ageing", text: "Semper nisi. Aenean vulputate eleifend tellus consequat vitae, eleifend ac, enim." },
];

const Benefits = () => {
    return (
        <section className="py-20 bg-surface">
            <Container>
                <SectionTitle title="Exercise Regularly" subtitle="Stay Healthy" />
                <div className="grid md:grid-cols-3 gap-10 mt-12">
                    {benefits.map((b, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="text-brand text-4xl mt-1">{b.icon}</div>
                            <div>
                                <h3 className="text-xl font-bold">{b.title}</h3>
                                <p className="text-white/70 mt-2 leading-relaxed">{b.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Benefits;