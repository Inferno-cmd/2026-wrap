import ChapterFrame from './ChapterFrame.jsx';
import MenuBoard from './MenuBoard.jsx';
import PhotoStack from './motion/PhotoStack.jsx';

const businessSkills = [
  'Managing daily operations',
  'Buying ingredients and managing costs',
  'Setting prices',
  'Understanding customer preferences',
  'Managing changing market conditions',
  'Adapting to seasonal demand',
];

export default function ChapterBusiness() {
  return (
    <ChapterFrame
      sectionClass="s-biz"
      id="business"
      labelId="t-biz"
      chapter="Chapter 3 · My entrepreneurial journey"
      title={<>In April, I became <em>an entrepreneur.</em></>}
    >
      <div>
        <p className="lede rv">
          I started a small food business selling chips, samosas and blended juice at a busy centre, where I had spotted an opportunity with few competing businesses.
        </p>
        <PhotoStack slots={['business-1', 'business-2', 'business-3']} />
        <p className="rv mut">
          Starting a business took more than enthusiasm. Then the market shifted. Flip the switch to see what I changed:
        </p>
        <MenuBoard />
        <h3 className="sub rv">What I learned to do</h3>
        <ul className="chips rv">
          {businessSkills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <p className="rv" style={{ marginTop: '2rem' }}>
          The business taught me practical lessons in entrepreneurship, adaptability, financial management and taking calculated risks. It also gave me a way to work towards greater financial independence.
        </p>
      </div>
    </ChapterFrame>
  );
}
