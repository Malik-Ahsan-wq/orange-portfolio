import React from 'react';
import Hero from '../components/Hero';
import FeatureSections from '../components/FeatureSections';
import SkillsTabs from '../components/SkillsTabs';

const Home = () => {
  return (
    <div>
      <Hero />
      <FeatureSections />
      <SkillsTabs />
    </div>
  );
};

export default Home;