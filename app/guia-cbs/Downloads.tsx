type Files = { pdf: { href: string; label: string }; planilha: { href: string; label: string } };

/** Os dois botões de download (obrigado e mensagem do "Não"). */
export default function Downloads({ files, light = false }: { files: Files; light?: boolean }) {
  return (
    <div className={`gc-downloads${light ? " gc-downloads--light" : ""}`}>
      <a className="lx27-btn lx27-btn--cyan" href={files.pdf.href} download>
        {files.pdf.label}
      </a>
      <a className={`lx27-btn ${light ? "lx27-btn--navy" : "lx27-btn--line"}`} href={files.planilha.href} download>
        {files.planilha.label}
      </a>
    </div>
  );
}
