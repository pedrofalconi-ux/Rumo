import Icon from "./Icon";

export default function Hero() {
  return (
    <header className="relative pt-28 sm:pt-32 lg:pt-40 pb-14 sm:pb-20 px-gutter overflow-hidden navy-section" id="inicio">
      <img
        aria-hidden="true"
        alt=""
        className="absolute right-[-9rem] top-24 hidden h-[34rem] w-[34rem] opacity-[0.08] lg:block"
        src="/rumo-compass-mark.svg"
      />

      <div className="max-w-container-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-primary-fixed-dim font-label-caps text-label-caps rounded-full border border-white/10">
            <Icon name="sparkle" className="h-3.5 w-3.5" />
            INTELIGENCIA EM TURISMO
          </div>

          <h1 className="font-headline-xl text-headline-xl text-white leading-tight">
            Monte, compre e gerencie toda a viagem em um so lugar.
          </h1>

          <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-xl">
            A plataforma definitiva para agencias e viajantes que buscam precisao, economia e uma experiencia de viagem
            sem atritos.
          </p>

          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 border-t border-white/15">
            <div className="flex -space-x-3">
              {[
                "Travel consultant",
                "Travel agent profile",
                "Digital nomad traveler",
              ].map((alt, index) => (
                <div
                  className="w-10 h-10 rounded-full border-2 border-primary bg-white/10 flex items-center justify-center overflow-hidden"
                  key={alt}
                >
                  <img
                    className="w-full h-full object-cover"
                    alt={alt}
                    src={[
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCVoORIEPSZkzAg-S37O5OKjt2ERAcI-nH93VNKNGhCZ-jy5Jy_kNkLNiaT-FR8Jn9o7EymTeRr993bDGaJ0Zh1m2qgQKs1ehZeIr6XHrTR1BMFVw-PBzVQlR6RNDC5AI0KFWS03HCxHeO234cNxSNi8gz3_nZyA6vxRve0exkmAvt8E-Fw7H7E06Gbf61jyODEzK9jm7CmUgbCV7kqcLOZOSAX5VEPEXIfXscW3YVYx0cEkh651bYj0HRBHCpLxz1-jx8bdQPG1Y",
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuCASe4meEZg8hGELX25eHTrHMZX7mS9_D7dGr5k_zdIanhQENJt1jE9ntTxNgXNBE3QxqjDXg8AfbiKNWSCOZWFvwF2UyRcWL02iZHmRDPcTni-tbOjrPVh6LaPnjKZbdwX1cZPc3lJcyCdwZtgWpqk1VrEvrfP9bmjdK9tTCTVqxLD7Mbtacvur5ajRYy8YPBkqqtlWuJ7hcFGBPaNaI97itjWu3Jg4o-pHhXXQyPbQzLyzp0ePHKpAxVUASk-qqxgflRFCwa1GW0",
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuCCWc9h0b8Qhi7AP_3sbC-cCPmxcpI3iXcVwNpOSz3SQ5st9RFDLpkQvZoPIDQslRLrZ7wTOPiLhld3vIC9JORpzlDd6pWkl6mbV6Beqi-AP1_Dmwf0o0DESB-qvoWR3q8YuMhx8O5PVSbcMHTJXRLO6C0cW8fTh4hKNuz2z3Y-azjFdebxifM9H0sffjVisE2fJclcjoeRLG4VgXbEI8QfehQbUt1WLY5h40z8aA4axRLjqG_zpkGuqs8Gxh8IZaiUcQG8fbDc_TU",
                    ][index]}
                  />
                </div>
              ))}
            </div>

            <div>
              <p className="font-body-md text-body-md font-bold text-white">+98.000 Viagens Intermediadas</p>
              <div className="flex text-rumo-accent-coral">
                {[...Array(5)].map((_, index) => (
                  <Icon key={index} name="star" className="h-4 w-4" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-rumo-accent-coral/15 blur-3xl rounded-full"></div>
          <div className="relative glass-panel rounded-2xl p-3 sm:p-4 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
            <img
              className="w-full h-auto rounded-lg"
              alt="Rumo Dashboard Interface"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdv_GrZeyYKJikLKtmNvO9zytQ62oBmprFRmN0uiFuKT3NKjVagv6hNcy0GZKipgacUsFE7LYR2lDdNJj6UhFW7XqdX0PkWccArqk62nJ7IR1BTN4enm3UCvRCeHKO8gujrOvH7g0esqjTzT7QBa2WZLuW2o91MBKuFxmxX3D0adNABJKh3u8CgODYz-Hjnbz93cW3xJMRJm28WTBxfqMOt2xR4SASfra2L096Vxbz_2dv4rHR5XPahjb-BlE4FpWN7Z_NdYb4S6M"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
