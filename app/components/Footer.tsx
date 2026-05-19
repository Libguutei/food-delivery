import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-[#111111] text-white font-sans select-none">
      <div className="w-full bg-[#EF4444] h-14 flex items-center justify-around px-4 overflow-hidden whitespace-nowrap">
        <p className="text-white font-medium text-base md:text-lg tracking-wide">
          Fresh fast delivered
        </p>
        <p className="text-white font-medium text-base md:text-lg tracking-wide hidden sm:block">
          Fresh fast delivered
        </p>
        <p className="text-white font-medium text-base md:text-lg tracking-wide hidden md:block">
          Fresh fast delivered
        </p>
        <p className="text-white font-medium text-base md:text-lg tracking-wide hidden lg:block">
          Fresh fast delivered
        </p>
        <p className="text-white font-medium text-base md:text-lg tracking-wide hidden xl:block">
          Fresh fast delivered
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-8 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-6">
          <div className="flex items-center gap-3 min-w-[180px]">
            <svg
              width="46"
              height="38"
              viewBox="0 0 46 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M21.4661 0.24198C21.2291 0.478965 21.2203 0.530356 21.2426 1.5663C21.2552 2.15901 21.225 2.68446 21.1755 2.7338C21.1259 2.78314 20.6008 2.89414 20.0086 2.98028C17.4119 3.35832 15.2288 4.11998 12.9118 5.45644C11.2389 6.42141 10.332 7.10036 8.96201 8.41362C7.54568 9.77131 6.61075 10.9553 5.40645 12.9164C5.06061 13.4798 4.39556 14.798 4.39556 14.9205C4.39556 14.9456 4.2871 15.2034 4.15456 15.4932C3.40896 17.1233 2.74567 20.133 2.72169 21.9948C2.70515 23.2824 2.75654 23.2271 1.46795 23.3449C0.491915 23.4341 0.337253 23.4735 0.174956 23.6739C-0.0801388 23.9889 -0.0554713 24.3321 0.243672 24.6312C0.494558 24.8821 0.506402 24.8837 1.58962 24.8202C2.19075 24.785 4.00401 24.6913 5.61915 24.612C7.2343 24.5327 9.32664 24.4242 10.2688 24.3707C12.9744 24.2174 13.6591 24.1821 15.0163 24.1264C16.351 24.0716 18.8048 23.9415 21.5258 23.7813C22.4142 23.729 23.7827 23.6631 24.567 23.6348C25.3513 23.6065 26.3424 23.5637 26.7695 23.5399C27.1966 23.516 28.6031 23.4498 29.8952 23.3928C31.1873 23.336 32.9493 23.2477 33.8107 23.1967C34.6721 23.1457 35.8835 23.0787 36.5026 23.0478C37.1217 23.0168 37.8926 22.9726 38.2156 22.9495C38.5387 22.9264 39.3536 22.882 40.0266 22.8506C44.4149 22.6468 45.5977 22.5474 45.7989 22.3653C46.0619 22.1272 46.0683 21.5269 45.8102 21.2933C45.6521 21.1502 45.4529 21.1276 44.5388 21.1487C43.9425 21.1625 43.4225 21.1415 43.3831 21.1022C43.3438 21.0627 43.2376 20.5374 43.1471 19.9346C42.9636 18.7109 42.9276 18.5378 42.7262 17.9087C42.6486 17.6664 42.5337 17.27 42.471 17.0277C42.4081 16.7854 42.317 16.5108 42.2685 16.4173C42.2198 16.3238 42.1801 16.1974 42.1801 16.1366C42.1801 15.9072 41.2488 13.8317 40.7617 12.9755C40.1169 11.8421 39.5494 10.9696 39.2569 10.6616C39.1309 10.5289 38.9115 10.2661 38.7694 10.0777C38.1678 9.27972 36.9438 8.05672 35.9437 7.25414C35.1665 6.6304 33.0211 5.21789 32.3913 4.91522C29.6127 3.58004 27.0152 2.89522 24.2341 2.76483C23.3564 2.72362 22.9368 2.66479 22.8415 2.56954C22.7592 2.48732 22.7019 2.21157 22.6969 1.87494C22.6781 0.60759 22.6502 0.405843 22.4651 0.201357C22.2086 -0.0820271 21.7723 -0.0643094 21.4661 0.24198ZM13.6928 7.26344C13.6916 7.33079 13.5044 7.67838 13.2768 8.03606C12.6521 9.01738 11.4437 11.2866 11.4436 11.4789C11.4435 11.5227 11.3333 11.7993 11.1987 12.0936C11.0641 12.3878 10.954 12.6845 10.954 12.753C10.954 12.8213 10.9131 12.9192 10.8631 12.9703C10.7311 13.1052 10.1131 15.5487 9.93589 16.6362C9.78377 17.569 9.72827 18.1246 9.63283 19.6707C9.54806 21.0425 9.29717 21.2325 7.53589 21.2593C6.16967 21.2801 5.92045 21.1753 5.67329 20.4758C5.48975 19.9564 5.61651 19.2719 6.25728 17.3214C6.78284 15.7218 6.8957 15.4399 7.45219 14.3358C8.33719 12.58 9.10825 11.4051 10.2787 10.0288C11.8626 8.16625 13.7028 6.67572 13.6928 7.26344ZM27.2523 26.8867C25.6318 26.9259 21.3166 27.1232 19.1276 27.2583C17.3433 27.3684 16.5484 27.4128 13.8906 27.5508C12.3563 27.6304 10.5723 27.7384 9.9262 27.7909C9.28014 27.8434 7.49615 27.9349 5.96176 27.9943C4.42738 28.0538 3.11118 28.1223 3.03699 28.1464C2.89818 28.1917 2.90826 28.3514 3.11402 29.3615C3.26604 30.1083 3.6989 31.5366 3.90799 31.9815C4.01733 32.214 4.17747 32.5896 4.26381 32.8162C4.70479 33.9727 5.64842 35.6088 6.49838 36.6906C6.75749 37.0205 6.97675 37.2904 6.98566 37.2904C6.99457 37.2904 7.21932 37.1857 7.48518 37.0579C8.8421 36.4053 9.48022 36.1208 9.90965 35.9771C11.2996 35.5124 13.6228 35.2115 15.2076 35.2913C16.6816 35.3654 24.4092 35.3632 25.4903 35.2882C26.6211 35.2099 27.2861 35.0761 27.9375 34.796C28.1528 34.7034 28.8136 34.4297 29.4058 34.1879C29.998 33.9462 30.5266 33.7134 30.5804 33.6706C30.6343 33.6278 31.1938 33.3693 31.8238 33.0961C32.4537 32.8229 33.0484 32.5559 33.1453 32.5027C33.3558 32.387 34.1206 32.0401 35.9642 31.224C36.718 30.8903 37.5549 30.5134 37.8241 30.3865C38.0933 30.2594 38.5778 30.0382 38.9008 29.8948C39.5464 29.6082 40.3375 29.2422 41.5624 28.6635C42.0034 28.4552 42.3916 28.2847 42.4252 28.2847C42.5646 28.2847 43.5374 27.7978 43.5998 27.6968C43.6371 27.6365 43.5861 27.4958 43.4867 27.3841C43.0455 26.8887 42.1856 26.7885 41.0477 27.1001C40.0669 27.3687 38.7366 27.7799 38.5093 27.8849C38.4016 27.9345 37.9611 28.0883 37.5304 28.2264C36.3337 28.6103 33.7049 29.5297 33.3465 29.6897C33.1711 29.768 32.8074 29.9064 32.5382 29.9974C32.269 30.0882 31.6082 30.3159 31.0699 30.5034C29.9959 30.8773 26.6929 31.584 25.5799 31.6782C24.7195 31.7509 24.4144 31.682 24.2092 31.3689C23.8544 30.8274 24.1202 30.079 24.7541 29.8345C25.0942 29.7032 26.4941 29.4634 26.9324 29.4612C27.2964 29.4594 29.5315 29.1025 30.92 28.8243C31.9009 28.6279 32.6325 28.2504 32.8271 27.8403C33.0174 27.4394 33.0164 27.3567 32.8183 27.0543L32.6581 26.8097L30.3956 26.8375C29.1514 26.8528 27.7368 26.875 27.2523 26.8867Z"
                fill="#EF4444"
              />
            </svg>
            <div>
              <h1 className="text-white text-xl font-bold tracking-tight">
                NomNom
              </h1>
              <p className="text-zinc-400 text-xs font-light">Swift delivery</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[120px]">
            <h2 className="text-zinc-500 text-xs font-semibold tracking-widest uppercase">
              NOMNOM
            </h2>
            <div className="flex flex-col gap-2.5 text-zinc-300 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Contact us
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Delivery zone
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-zinc-500 text-xs font-semibold tracking-widest uppercase">
              MENU
            </h2>
            <div className="flex gap-16 text-zinc-300 text-sm">
              <div className="flex flex-col gap-2.5">
                <a href="#" className="hover:text-white transition-colors">
                  Appetizers
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Salads
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Pizzas
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Lunch favorites
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Main dishes
                </a>
              </div>
              <div className="flex flex-col gap-2.5">
                <a href="#" className="hover:text-white transition-colors">
                  Side dish
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Brunch
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Desserts
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Beverages
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Fish & Sea foods
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[120px]">
            <h2 className="text-zinc-500 text-xs font-semibold tracking-widest uppercase">
              FOLLOW US
            </h2>
            <div className="flex items-center gap-4 text-zinc-300">
              <a href="#" className="hover:text-white transition-colors">
                <svg className="w-5 height-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <svg className="w-5 height-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-zinc-800 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>Copy right 2024 © Nomnom LLC</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Privacy policy
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Terms and conditions
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Cookie policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
