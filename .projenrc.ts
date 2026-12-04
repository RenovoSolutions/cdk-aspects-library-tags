import { awscdk, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Renovo Solutions',
  authorAddress: 'webmaster+cdk@renovo1.com',
  cdkVersion: '2.275.0',
  cdkCliVersion: '2.1129.0',
  constructsVersion: '10.6.0',
  addPackageManagerToDevEngines: false,
  tsconfig: {
    compilerOptions: {
      types: ['node', 'jest'],
    },
  },
  tsconfigDev: {
    compilerOptions: {
      isolatedModules: true,
      sourceMap: false,
    },
  },
  pnpmOptions: {
    workspaceYamlOptions: {
      minimumReleaseAgeExclude: ['@renovolive/*', '@renovosolutions/*'],
    },
  },
  defaultReleaseBranch: 'master',
  jsiiVersion: '~6.0',
  name: '@renovosolutions/cdk-aspects-library-tags',
  packageManager: javascript.NodePackageManager.PNPM,
  description: 'A library of CDK aspects for tagging AWS resources',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/RenovoSolutions/cdk-aspects-library-tags.git',
  keywords: [
    'aws-cdk',
    'aws-cdk-aspects',
    'aspects',
    'tags',
    'kms',
    'projen',
  ],
  buildWorkflow: false,
  depsUpgrade: true,
  depsUpgradeOptions: {
    workflow: false,
    exclude: ['projen'],
  },
  githubOptions: {
    mergify: false,
    pullRequestLintOptions: {
      semanticTitle: false,
    },
  },
  stale: false,
  releaseToNpm: true,
  release: true,
  npmAccess: javascript.NpmAccess.PUBLIC,
  docgen: true,
  eslint: true,
  publishToPypi: {
    distName: 'renovosolutions.aws-cdk-aspects-tags',
    module: 'renovosolutions_aspects_tags',
  },
});

new javascript.UpgradeDependencies(project, {
  include: ['projen'],
  taskName: 'upgrade-projen',
  workflow: false,
  workflowOptions: {
    schedule: javascript.UpgradeDependenciesSchedule.WEEKLY,
  },
});

// Ignore the release workflow file so it's not committed to git
project.gitignore.exclude('!/.github/workflows/release.yml');
project.gitignore.addPatterns('.github/workflows/release.yml');

project.eslint?.addRules({
  '@typescript-eslint/no-unused-vars': ['error', {
    argsIgnorePattern: '^_',
    varsIgnorePattern: '^_',
    caughtErrorsIgnorePattern: '^_',
  }],
});

project.package.file.addDeletionOverride('packageManager');

project.testTask.env('CDK_VALIDATION', 'false');

project.synth();
