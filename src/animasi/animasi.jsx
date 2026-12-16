import kucing from '../assets/kucing1.png';

const KucingAnimasi = () => {
  return (
    <>
      <style>{`
        .wajah-petualang-cont {
          position: relative;
          height: 100%;
          width: 110px;
          overflow: hidden;
          background: transparent;
        }

        .wajah-wajah {
          position: absolute;
          top: 0;
          left: 8px;
          height: 92px;
          width: 96px;
          background-image: url(${kucing});
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          animation: kucing-jatuh 4.6s ease-in-out infinite;
        }

        @keyframes kucing-jatuh {
          0%   { transform: translate(0px, -110px); opacity: 1; }
          18%  { transform: translate(0px, 140px);  opacity: 1; }
          20%  { transform: translate(-3px, 140px); }
          22%  { transform: translate(3px, 140px); }
          24%  { transform: translate(-3px, 140px); }
          26%  { transform: translate(3px, 140px); }
          28%  { transform: translate(-3px, 140px); }
          30%  { transform: translate(3px, 140px); }
          32%  { transform: translate(-3px, 140px); }
          34%  { transform: translate(3px, 140px); }
          36%  { transform: translate(0px, 140px); }
          58%  { transform: translate(0px, 320px); opacity: 1; }
          60%  { opacity: 0; }
          95%  { transform: translate(0px, -110px); opacity: 0; }
          100% { transform: translate(0px, -110px); opacity: 1; }
        }
      `}</style>

      <div className="wajah-petualang-cont">
        <div className="wajah-wajah"></div>
      </div>
    </>
  );
};

export default KucingAnimasi;
