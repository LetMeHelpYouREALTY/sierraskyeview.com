# Vercel Environment Variables Setup

## Required Environment Variables

Add these exact variables in your Vercel project settings:

### 1. Go to Vercel Dashboard
- Navigate to your project: `sierraskyeview.com`
- Go to **Settings** → **Environment Variables**

### 2. Add These Variables (store secrets in 1Password Environments, never in git):

```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<from-1password-environment>
CLOUDINARY_API_SECRET=<from-1password-environment>
CLOUDINARY_FOLDER=sierraskyeview
FOLLOW_UP_BOSS_API_KEY=<from-1password-environment>
```

> **Local development with 1Password Developer Tools:** Store these keys in a 1Password Developer Environment (marking `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `FOLLOW_UP_BOSS_API_KEY`, and `CLOUDFLARE_API_TOKEN` as `concealed: true`) and mount it as a local FIFO at `.env.local`. See `.1password/environments.toml` and `.env.local.example`.

### 3. Environment Selection:
- ✅ **Production**
- ✅ **Preview** 
- ✅ **Development**

### 4. After Adding Variables:
- Click **Save**
- Go to **Deployments** tab
- Click **Redeploy** on the latest deployment

## Cloudinary Setup Checklist:
- ✅ Cloud Name configured in Vercel & 1Password (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`)
- ✅ API Key & API Secret stored concealed in Vercel & 1Password (`CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)
- ✅ Folder configured (`CLOUDINARY_FOLDER=sierraskyeview`)
- ✅ Follow Up Boss key stored concealed for `/api/contact` (`FOLLOW_UP_BOSS_API_KEY`)
- ✅ Next.js build: ✅ Working
- ✅ Static generation: ✅ Working

## Next Steps:
1. Upload your images to the `sierraskyeview` folder in Cloudinary Media Library
2. Deploy to Vercel with these environment variables
3. Your photo gallery will be live!

## Image Upload Instructions:
1. Go to [Cloudinary Dashboard](https://cloudinary.com/console)
2. Navigate to **Media Library**
3. Create folder: `sierraskyeview` (if not exists)
4. Upload your photos to this folder
5. The gallery will automatically display them
