const HeroSection = () => {
  return (
    <section className="bg-white py-32 px-6">
      <div className="bg-[#1a1a1a] h-[150px] absolute top-0 left-0 w-full opacity-10 -z-10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 grid-cols-1  gap-20 items-center">
        {/* Left Side Text */}
        <div className=" space-y-12">
          <div>
            <h2 className="text-[#7c7fff] text-[35px] font-medium leading-tight mb-4">
              Ready to transform your business?
            </h2>
            <p className="text-2xl font-bold text-zinc-800">Let's talk.</p>
          </div>

          <div className="space-y-6">
            <p className="text-2xl text-zinc-800 leading-relaxed max-w-lg">
              The platform LowCode Agency crafted for us is incredibly
              professional, a true 10x improvement over our prior system.
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/150?u=dylan"
                className="w-12 h-12 rounded-full border-2 border-zinc-100"
                alt="avatar"
              />
              <div>
                <p className="font-bold text-zinc-900">
                  Dylan Dickman,{" "}
                  <span className="text-zinc-400 font-normal">COO</span>
                </p>
                <p className="text-xs text-zinc-400">Known.dev</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className=" w-full ">
          <div className="bg-white border border-zinc-100 rounded-3xl p-10 shadow-2xl shadow-zinc-200">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First name*" />
                <Input label="Last name*" />
              </div>
              <Input label="Email address*" type="email" />
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-800">
                  Phone number*
                </label>
                <div className="flex border border-zinc-200 rounded-lg p-2.5 items-center">
                  <span className="text-lg mr-2">🇺🇸</span>
                  <input
                    type="tel"
                    className="w-full outline-none text-zinc-600"
                    placeholder="(201) 555-0123"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button className="border-2 border-zinc-100 text-zinc-300 px-8 py-2 rounded-2xl font-bold cursor-not-allowed">
                  Next
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

const Input = ({ label, type = "text" }) => (
  <div className="space-y-2">
    <label className="text-xs font-bold text-zinc-800 uppercase tracking-tighter">
      {label}
    </label>
    <input
      type={type}
      className="w-full border border-zinc-200 rounded-lg p-3 outline-none focus:border-zinc-400 transition-colors"
    />
  </div>
);
