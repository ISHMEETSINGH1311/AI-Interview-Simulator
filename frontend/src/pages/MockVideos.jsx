function MockVideos() {

  const videos = [

    {
      title: "Google SDE Mock Interview",
      url: "https://www.youtube.com/embed/HG68Ymazo18"
    },

    {
      title: "Amazon HR Interview",
      url: "https://www.youtube.com/embed/1mHjMNZZvFo"
    },

    {
      title: "Microsoft Technical Interview",
      url: "https://www.youtube.com/embed/oVVdezJ0e7w"
    }

  ];

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold mb-12">
        Mock Interview Videos
      </h1>

      <div className="space-y-12">

        {videos.map((video, index) => (

          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-2xl"
          >

            <h2 className="text-3xl font-bold mb-6">
              {video.title}
            </h2>

            <iframe
              width="100%"
              height="500"
              src={video.url}
              title={video.title}
              allowFullScreen
              className="rounded-2xl"
            />

          </div>

        ))}

      </div>

    </div>

  );

}

export default MockVideos;