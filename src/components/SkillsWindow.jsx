import skillsData from '@/data/skills.json'

export default function SkillsWindow() {
  return (
    <div className="mb-12">
      <div className="mb-2">
        <span className="text-[#98971a]">pedro@portfolio</span>
        <span className="text-[#ebdbb2]"> ~ $ </span>
        <span className="text-[#ebdbb2]">cat skills.md</span>
      </div>
      
      <h2 className="text-[#d79921] text-xl font-bold mb-4">Skills</h2>
      
      {Object.entries(skillsData).map(([category, skills]) => (
        <div key={category} className="mb-4">
          <h3 className="text-[#b16286] font-bold capitalize mb-2">{category.replace('_', ' ')}</h3>
          <ul className="list-disc list-inside ml-4 space-y-1">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
