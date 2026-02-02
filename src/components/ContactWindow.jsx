export default function ContactWindow() {
  return (
    <div className="mb-12">
      <div className="mb-2">
        <span className="text-[#98971a]">pedro@portfolio</span>
        <span className="text-[#ebdbb2]"> ~ $ </span>
        <span className="text-[#ebdbb2]">contact</span>
      </div>
      
      <h2 className="text-[#d79921] text-xl font-bold mb-4">Contact</h2>
      
      <ul className="list-disc list-inside ml-4 space-y-2">
        <li>
          <span className="text-[#a89984]">GitHub:</span>{' '}
          <a href="https://github.com/pedro-boudoux" target="_blank" rel="noopener noreferrer">
            github.com/pedro-boudoux
          </a>
        </li>
        <li>
          <span className="text-[#a89984]">LinkedIn:</span>{' '}
          <a href="https://www.linkedin.com/in/pedroboudoux/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/pedroboudoux
          </a>
        </li>
      </ul>
      
      <div className="mt-8 text-[#a89984] text-sm">
        <p>This site was styled with the <a href="https://github.com/morhetz/gruvbox" target="_blank" rel="noopener noreferrer">Gruvbox theme</a></p>
      </div>
    </div>
  )
}
