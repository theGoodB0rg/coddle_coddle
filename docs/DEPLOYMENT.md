# Vercel Deployment Guide for Coddle

## Prerequisites
- Node.js installed on your local machine.
- Basic knowledge of Git and GitHub.
- A Vercel account (sign up at [vercel.com](https://vercel.com)).

## Local Testing Checklist
1. Ensure all dependencies are installed: `npm install`
2. Run application locally: `npm run dev`
3. Verify functionality and fix any issues before deploying.

## Vercel Deployment via GitHub Integration
1. Go to [vercel.com](https://vercel.com) and log in.
2. Click on "New Project".
3. Select your GitHub repository (theGoodB0rg/coddle).
4. Configure the project settings as needed.
5. Click "Deploy" to deploy your application.

## Vercel Deployment via CLI
1. Install Vercel CLI globally: `npm i -g vercel`
2. Navigate to your project directory.
3. Run `vercel` and follow the prompts to deploy.

## Custom Domain Setup for coddle.dev with DNS Configuration
1. In the Vercel dashboard, go to your project settings.
2. Under the "Domains" section, add `coddle.dev`.
3. Follow the instructions to set up DNS records:
   - Add an A record pointing to Vercel's IP address.
   - Add a CNAME record for `www` pointing to your domain.

## Auto-Deploy Workflow
- Every push to the main branch automatically triggers a deployment in Vercel.

## Environment Variables Reference
- Configure environment variables in the Vercel dashboard under the "Settings" tab for your project.
- Common variables include `DATABASE_URL`, `API_KEY`, etc.

## Performance Optimization
- Use Vercel's built-in caching features.
- Optimize images and other static assets.
- Utilize serverless functions for backend processes.

## Rollback Procedures
- If a deployment fails, use the Vercel dashboard to roll back to a previous deployment.

## Monitoring and Debugging Instructions
- Use Vercel's analytics to monitor performance.
- Check logs in the Vercel dashboard for debugging.

## Production Checklist with Lighthouse Targets
- Aim for at least 90 in Performance, Accessibility, Best Practices, and SEO.

## Post-Deploy Tasks
1. Verify the deployment on the live site.
2. Check for broken links and correct them.
3. Update documentation if necessary.

## Troubleshooting Section
- If the deployment fails, check the build logs for errors.
- Ensure all environment variables are correctly set.
- Refer to Vercel's documentation for common issues.

## Vercel Free Tier Limits
- Limited to a certain number of serverless function executions and bandwidth.
- Check Vercel's pricing page for detailed limits.

## Support Resources
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community Forum](https://vercel.com/community)