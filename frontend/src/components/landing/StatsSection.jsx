function StatsSection() {

  const stats = [

    {
      number: "50K+",
      label: "AI Interviews Completed",
      emoji: "🧠",
      color: "text-cyan-400"
    },

    {
      number: "95%",
      label: "AI Accuracy",
      emoji: "⚡",
      color: "text-purple-400"
    },

    {
      number: "10K+",
      label: "Active Users",
      emoji: "🚀",
      color: "text-orange-400"
    },

    {
      number: "100+",
      label: "Supported Companies",
      emoji: "🏢",
      color: "text-green-400"
    }

  ];

  return (

    <section className="relative py-24 px-6 md:px-10">

      <div className="max-w-[1500px] mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div

              key={index}

              className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-10 text-center hover:-translate-y-3 hover:border-cyan-500 transition-all duration-500 backdrop-blur-2xl"

            >

              <div className="text-6xl mb-6">

                {item.emoji}

              </div>

              <h2 className={`text-6xl font-black mb-4 ${item.color}`}>

                {item.number}

              </h2>

              <p className="text-zinc-400 text-xl">

                {item.label}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default StatsSection;