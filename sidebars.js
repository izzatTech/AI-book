/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Module 1: Introduction to Physical AI',
      items: ['module1/module1-overview', 'module1/chapter1', 'module1/chapter2'],
    },
    {
      type: 'category',
      label: 'Module 2: ROS 2 Fundamentals',
      items: ['module2/module2-overview', 'module2/chapter3', 'module2/chapter4', 'module2/chapter5'],
    },
    {
      type: 'category',
      label: 'Module 3: Robot Simulation',
      items: ['module3/module3-overview', 'module3/chapter6', 'module3/chapter7'],
    },
    {
      type: 'category',
      label: 'Module 4: NVIDIA Isaac Platform',
      items: ['module4/module4-overview', 'module4/chapter8', 'module4/chapter9', 'module4/chapter10'],
    },
    {
      type: 'category',
      label: 'Module 5: Advanced Humanoid Robotics',
      items: ['module5/module5-overview', 'module5/chapter11', 'module5/chapter12', 'module5/chapter13'],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

module.exports = sidebars;
