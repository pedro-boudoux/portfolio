import heroData from '@/data/hero.json'

export default function Hero() {
  return (
    <div className="mb-12">
      <h1 className="text-[#d79921] text-2xl font-bold mb-6">{heroData.name}</h1>
      
      <div className="mb-2">
        <span className="text-[#98971a]">pedro@portfolio</span>
        <span className="text-[#ebdbb2]"> ~ $ </span>
        <span className="text-[#ebdbb2]">me -h</span>
      </div>
      
      <ul className="list-disc list-inside mb-6 ml-4 space-y-1">
        {heroData.links.map((link) => (
          <li key={link.name}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
      
      <p className="mb-4 leading-relaxed">{heroData.bio}</p>
      
      <div className="mb-2 mt-8">
        <span className="text-[#98971a]">pedro@portfolio</span>
        <span className="text-[#ebdbb2]"> ~ $ </span>
        <span className="text-[#ebdbb2]">glow interests.md</span>
      </div>
      
      <h2 className="text-[#d79921] text-xl font-bold mb-3">Interests</h2>
      <ul className="list-disc list-inside ml-4 space-y-1">
        {heroData.interests.map((interest) => (
          <li key={interest}>{interest}</li>
        ))}
      </ul>
    </div>
  )
}
