// Assinatura "cz." (assets/assinatura.svg da marca pessoal). Uma cor: currentColor. Só na entrada e no rodapé.
export default function Assinatura({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -1132 2616 1154" role="img" aria-label="cz.">
      <path fill="currentColor" d="M547 22Q378 22 255.5 -50.5Q133 -123 66.5 -252.5Q0 -382 0 -554Q0 -728 66.5 -857.5Q133 -987 255.5 -1059.5Q378 -1132 547 -1132Q646 -1132 730 -1106Q814 -1080 879 -1032Q944 -984 986 -915Q1028 -846 1044 -760L765 -708Q756 -752 737 -786.5Q718 -821 691 -845.5Q664 -870 628.5 -883Q593 -896 550 -896Q470 -896 415.5 -853Q361 -810 333.5 -733Q306 -656 306 -555Q306 -456 333.5 -379Q361 -302 415.5 -258Q470 -214 550 -214Q593 -214 629 -227.5Q665 -241 693 -266.5Q721 -292 740 -328Q759 -364 767 -409L1046 -358Q1030 -269 988 -199.5Q946 -130 881 -80Q816 -30 731.5 -4Q647 22 547 22Z M1182.6 0V-182L1733.6 -868V-876H1199.6V-1118H2096.6V-919L1576.6 -250V-242H2115.6V0Z M2236 0h380v-380h-380z" />
    </svg>
  )
}
