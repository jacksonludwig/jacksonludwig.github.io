import GithubIcon from "./assets/GithubIcon";
import LinkedinIcon from "./assets/LinkedInicon";
import Gallery from "./components/Gallery";

function InfoCardRow(props: { title: string; description: string }) {
  return (
    <div className="flex flex-row justify-between text-right">
      <span className="underline max-w-[50%]">{props.title}:</span>
      <span className="max-w-[50%] text-balance">{props.description}</span>
    </div>
  );
}

function InfoCard({ className, ...props }: React.HTMLProps<HTMLDivElement>) {
  return (
    <section
      className={
        "overflow-auto rounded-md border border-solid border-slate-200 shadow-sm flex flex-col py-2 px-3 bg-slate-50 text-slate-700 gap-y-3 " +
        className
      }
      {...props}
    >
      <InfoCardRow title="name" description="jackson ludwig" />
      <InfoCardRow
        title="experience"
        description="Lynkwell (team lead + full-stack software engineer), theCoderSchool (programming teacher)"
      />
      <InfoCardRow
        title="likes"
        description="system design, ci/cd workflows, testing, documenting, open source"
      />
      <InfoCardRow title="dislikes" description="creating personal websites" />
      <InfoCardRow
        title="education"
        description="stony brook university (computer science)"
      />
    </section>
  );
}

function Links() {
  return (
    <div className="flex flex-col gap-y-1">
      <a
        target="_blank"
        href="https://www.linkedin.com/in/jackson-ludwig-6795b11b5/"
        className="flex flex-row items-center gap-x-2 text-sm text-cyan-700"
      >
        <LinkedinIcon /> me on linkedIn
      </a>
      <a
        target="_blank"
        href="https://github.com/jacksonludwig"
        className="flex flex-row items-center gap-x-2 text-sm text-cyan-700"
      >
        <GithubIcon /> my github
      </a>
    </div>
  );
}

export default function App() {
  return (
    <div className="h-screen w-full overflow-y-auto snap-y snap-mandatory bg-slate-100">
      <div className="h-screen flex flex-col items-center justify-center gap-y-3 px-4 snap-start">
        <InfoCard className="max-w-[50rem]" />
        <Links />
      </div>
      <div className="h-screen flex items-center justify-center px-4 snap-start">
        <Gallery />
      </div>
    </div>
  );
}
