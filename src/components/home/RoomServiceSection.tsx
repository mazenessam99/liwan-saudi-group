import { roomServices } from "@/data/roomServices";
import SectionHeader from "../shared/SectionHeader";
import { motion } from "framer-motion";
import { BellRing, BellRingIcon } from "lucide-react";
export default function RoomServiceSection() {
    const imgUrl = 'https://www.wonderdays.co.uk/uploads/products/_1200x630_crop_center-center_82_none/romantic-break-1.jpg?mtime=1746114752'
    return (
        <section className="py-20">
            <SectionHeader eyebrow="راحتك أولاً" title="خدمة الغرف" subtitle="كل ما تحتاجه يصلك إلى باب غرفتك، بعناية وفي أي وقت." />
            <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="relative rounded-2xl overflow-hidden">
                        <img src={imgUrl} className="w-full aspect-4/3 object-cover rounded-3xl shadow-luxe hover:scale-110 transition-transform duration-500" alt="خدمات الضيافة داخل الغرف" />
                    </div>

                    <div className="absolute bg-card text-center -bottom-6 -inset-e-6  rounded-2xl px-6 py-4 border border-border hidden md:block">
                        <div className="text-3xl font-bold text-gold">15 د</div>
                        <div className="text-sm text-muted-foreground">متوسط زمن التوصيل</div>
                    </div>

                </motion.div>
                <div className="grid sm:grid-cols-2 gap-4">
                    {roomServices.map((item, i) => {
                        const Icon = item.icon;
                        return (

                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="bg-card rounded-2xl p-5 border border-border hover:border-gold hover:shadow-luxe cursor-pointer transition"
                            >
                                <Icon className="w-6 h-6 mb-3 text-gold" />
                                <h3 className="font-bold mb-1">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>

                            </motion.div>
                        )
                    })}
                    <div className="sm:col-span-2 flex justify-start pt-1">
                        <button
                            type="button"
                            className="inline-flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-charcoal px-6 py-3 rounded-full font-bold cursor-pointer transition"
                        >
                            <BellRingIcon className="w-4 h-4" />
                            اطلب الخدمة الآن
                        </button>
                    </div>
                </div>
            </div>




        </section >
    )
}
