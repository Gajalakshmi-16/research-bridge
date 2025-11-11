# MedConnect - Medical Research Platform

A comprehensive platform connecting patients with medical researchers, featuring search functionality, forums, and collaboration tools.

## 🚀 Features

### For Patients
- **Smart Search**: Find researchers, clinical trials, and publications with AI-powered matching scores
- **Expert Profiles**: View detailed researcher profiles with publications and clinical trials
- **Forum Discussions**: Ask questions and get answers from medical experts
- **Favorites & Summaries**: Save items and generate professional summaries for doctor visits
- **Location-Based Results**: Find experts and trials near you
- **Mobile Responsive**: Works seamlessly on all devices

### For Researchers
- **Professional Profiles**: Showcase expertise, publications, and clinical trials
- **Collaboration Tools**: Connect with other researchers and manage collaboration requests
- **Patient Interaction**: Answer patient questions and share knowledge
- **Publication Management**: Link to PubMed, Google Scholar, and other databases
- **Trial Management**: Display and manage clinical trial information

### General System
- **Dual User Types**: Separate interfaces for patients and researchers
- **Advanced Search**: Filter by specialty, location, availability
- **Real-time Matching**: Intelligent scoring system for relevance
- **Secure Messaging**: Direct communication between users
- **Professional Integration**: Links to PubMed, ClinicalTrials.gov, etc.

## 🛠 Tech Stack

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom components
- **Icons**: Heroicons
- **TypeScript**: Full type safety
- **Responsive Design**: Mobile-first approach

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medical-research-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Project Structure

```
app/
├── globals.css                 # Global styles and Tailwind
├── layout.tsx                  # Root layout component
├── page.tsx                    # Homepage with user type selection
├── search/
│   └── page.tsx               # Advanced search with filters
├── forum/
│   └── page.tsx               # Community forum
├── patient/
│   ├── dashboard/page.tsx     # Patient dashboard
│   └── favorites/page.tsx     # Favorites with summary generation
├── researcher/
│   ├── dashboard/page.tsx     # Researcher dashboard
│   └── [id]/page.tsx         # Researcher profile pages
```

## 🎯 Key Features Implementation

### Search with Matching Scores
- Intelligent relevance scoring (85-96% matches)
- Filter by user type (patient vs researcher queries)
- Location-based prioritization
- Real-time search suggestions

### User Profiles
- Comprehensive researcher profiles
- Publication integration (PubMed links)
- Clinical trial information (ClinicalTrials.gov)
- Collaboration status indicators

### Forum System
- Category-based discussions
- Expert verification badges
- Patient question prioritization
- Mobile-optimized interface

### Favorites & Summaries
- Checkbox selection system
- Professional summary generation
- Downloadable markdown format
- Doctor visit preparation

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
# Add your API keys and configuration here
NEXT_PUBLIC_API_URL=your_api_url
DATABASE_URL=your_database_url
```

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- Primary color scheme (indigo blue as requested)
- Custom component classes
- Responsive breakpoints
- Accessibility-compliant contrast ratios

## 📱 Mobile Responsiveness

The platform is fully responsive with:
- Mobile-first design approach
- Touch-friendly interface elements
- Optimized loading performance
- Consistent experience across devices

## 🧪 Testing

### Manual Testing Checklist

#### Patient Flow
- [ ] Search works for patient queries (e.g., "glioblastoma diet")
- [ ] Results show relevant researchers with matching scores
- [ ] Researcher profiles display publications and trials
- [ ] Forum allows posting and commenting
- [ ] Favorites system works with summary generation
- [ ] Mobile version loads quickly without errors

#### Researcher Flow
- [ ] Search works for researcher queries (e.g., "glioblastoma immunotherapy")
- [ ] Profile editing and management
- [ ] Collaboration request system
- [ ] Publication and trial linking
- [ ] Forum participation and expert responses

#### General System
- [ ] User type distinction works correctly
- [ ] Location services prioritize nearby results
- [ ] All links and buttons function properly
- [ ] No console errors or broken functionality
- [ ] Consistent styling and readable text

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npx vercel
```

## 📋 Hackathon Checklist Status

### ✅ Patient Features
- [x] Search with matching scores
- [x] Researcher profiles with publications/trials
- [x] Forum with disease-specific discussions
- [x] Mobile responsive design
- [x] Favorites with summary generation

### ✅ Researcher Features
- [x] Professional search and profiles
- [x] Collaboration request system
- [x] Publication and trial management
- [x] Forum participation
- [x] Professional networking tools

### ✅ General System
- [x] Dual user type distinction
- [x] Advanced search with filters
- [x] Location-based prioritization
- [x] Professional styling (indigo blue theme)
- [x] Mobile/tablet/desktop compatibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or issues:
1. Check the documentation
2. Review the testing checklist
3. Test on the deployed link
4. Contact the development team

---

**Built for the Medical Research Hackathon** 🏆