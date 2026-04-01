import Navbar from '@/components/Navbar';
import { getSiteData } from '@/lib/data';
import Hero from '@/components/Hero';
import Features from '@/components/Features';

export default async function Page() {
  const data = await getSiteData();
  const pageData = data.pages.find((p: any) => p.route === '/');

  // Map of component types to their imported React components
  const ComponentMap: Record<string, any> = {
    Hero: Hero,
    Features: Features
  };

  return (
    <main>
      <Navbar projectName={data.projectName} pages={data.pages} />
      {pageData.components.map((comp: any, i: number) => {
        const Component = ComponentMap[comp.type];
        return <Component key={i} {...comp.props} />;
      })}
    </main>
  );
}