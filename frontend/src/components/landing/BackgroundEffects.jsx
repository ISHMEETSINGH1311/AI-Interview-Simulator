function BackgroundEffects() {

  return (

    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">

      {/* TOP LEFT */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[140px]" />

      {/* TOP RIGHT */}

      <div className="absolute top-[100px] right-[-150px] w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-[140px]" />

      {/* CENTER */}

      <div className="absolute top-[40%] left-[35%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[130px]" />

      {/* BOTTOM LEFT */}

      <div className="absolute bottom-[-200px] left-[10%] w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[150px]" />

      {/* BOTTOM RIGHT */}

      <div className="absolute bottom-[-150px] right-[5%] w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px]" />

    </div>

  );

}

export default BackgroundEffects;