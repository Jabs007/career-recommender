# -*- coding: utf-8 -*-
"""
FastAPI Backend for AI Career Roadmap Recommender Mobile App
Exposes the recommendation engine via REST API
"""
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
import sys
import os
from datetime import datetime
import pandas as pd

# Add parent directory to path to import models
sys.path.append(os.path.dirname(os.path.dirname(__file__)))
from models.recommender import CareerRecommender

app = FastAPI(
    title="AI Career Roadmap API",
    description="REST API for Kenyan Career Recommendation System",
    version="1.0.0"
)

# CORS configuration for mobile app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your mobile app's origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize recommender
recommender = None

def get_recommender():
    global recommender
    if recommender is None:
        recommender = CareerRecommender()
    return recommender

# Pydantic Models
class KCSEResults(BaseModel):
    """KCSE examination results"""
    mean_grade: str = Field(..., description="Overall mean grade (e.g., 'B+')")
    mathematics: str = Field(..., description="Mathematics grade")
    english: str = Field(..., description="English grade")
    kiswahili: str = Field(..., description="Kiswahili grade")
    biology: Optional[str] = Field(None, description="Biology grade")
    chemistry: Optional[str] = Field(None, description="Chemistry grade")
    physics: Optional[str] = Field(None, description="Physics grade")
    geography: Optional[str] = Field(None, description="Geography grade")
    history: Optional[str] = Field(None, description="History grade")
    cre: Optional[str] = Field(None, description="CRE grade")
    ire: Optional[str] = Field(None, description="IRE grade")
    business: Optional[str] = Field(None, description="Business Studies grade")
    agriculture: Optional[str] = Field(None, description="Agriculture grade")
    home_science: Optional[str] = Field(None, description="Home Science grade")

class RecommendationRequest(BaseModel):
    """Request for career recommendations"""
    career_interest: str = Field(..., description="User's career interest/dream in plain text")
    kcse_results: KCSEResults
    top_n: int = Field(10, description="Number of recommendations to return", ge=1, le=50)

class ProgramRecommendation(BaseModel):
    """Single program recommendation"""
    program_name: str
    institution: str
    program_type: str  # Degree, Diploma, Hybrid
    eligibility_status: str  # Eligible, Aspirational, Not Eligible
    eligibility_reason: Optional[str]
    similarity_score: float
    department: str
    cluster_subjects: List[str]
    minimum_requirements: Dict[str, Any]
    job_market_demand: Optional[float]
    salary_range: Optional[Dict[str, Any]]

class RecommendationResponse(BaseModel):
    """Response containing recommendations"""
    recommendations: List[ProgramRecommendation]
    user_profile: Dict[str, Any]
    analysis_summary: Dict[str, Any]
    timestamp: str

class DepartmentInfo(BaseModel):
    """Department information"""
    name: str
    description: str
    typical_careers: List[str]
    required_skills: List[str]
    job_market_outlook: str
    salary_range: Dict[str, Any]
    micro_certifications: List[str]

class HealthCheckResponse(BaseModel):
    """Health check response"""
    status: str
    timestamp: str
    version: str
    recommender_loaded: bool

# API Endpoints

@app.get("/", response_model=HealthCheckResponse)
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0",
        "recommender_loaded": recommender is not None
    }

@app.post("/api/v1/recommendations", response_model=RecommendationResponse)
async def get_recommendations(request: RecommendationRequest):
    """
    Get personalized career recommendations based on KCSE results and interests
    """
    try:
        rec = get_recommender()
        
        # Convert KCSE results to dict format expected by recommender
        kcse_dict = request.kcse_results.dict()
        
        # Get recommendations
        results = rec.recommend(
            career_interest=request.career_interest,
            kcse_results=kcse_dict,
            top_n=request.top_n
        )
        
        # Format response
        recommendations = []
        for _, row in results.iterrows():
            rec_item = ProgramRecommendation(
                program_name=row.get('Programme', ''),
                institution=row.get('Institution', ''),
                program_type=row.get('ProgramType', 'Degree'),
                eligibility_status=row.get('EligibilityStatus', 'Unknown'),
                eligibility_reason=row.get('EligibilityReason'),
                similarity_score=float(row.get('SimilarityScore', 0)),
                department=row.get('Department', ''),
                cluster_subjects=row.get('ClusterSubjects', []),
                minimum_requirements=row.get('MinimumRequirements', {}),
                job_market_demand=float(row.get('JobDemand', 0)) if pd.notna(row.get('JobDemand')) else None,
                salary_range=row.get('SalaryRange')
            )
            recommendations.append(rec_item)
        
        # Create analysis summary
        analysis_summary = {
            "total_programs_analyzed": len(results),
            "eligible_programs": len(results[results['EligibilityStatus'] == 'Eligible']),
            "aspirational_programs": len(results[results['EligibilityStatus'] == 'Aspirational']),
            "top_department": results.iloc[0]['Department'] if len(results) > 0 else None,
            "average_similarity": float(results['SimilarityScore'].mean()) if len(results) > 0 else 0
        }
        
        return {
            "recommendations": recommendations,
            "user_profile": {
                "mean_grade": request.kcse_results.mean_grade,
                "career_interest": request.career_interest,
                "key_subjects": {
                    "mathematics": request.kcse_results.mathematics,
                    "english": request.kcse_results.english,
                    "kiswahili": request.kcse_results.kiswahili
                }
            },
            "analysis_summary": analysis_summary,
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation error: {str(e)}")

@app.get("/api/v1/departments", response_model=List[str])
async def get_departments():
    """Get list of all available departments"""
    try:
        rec = get_recommender()
        # Extract unique departments from the courses data
        if hasattr(rec, 'courses_df'):
            departments = rec.courses_df['Department'].unique().tolist()
            return sorted([d for d in departments if pd.notna(d)])
        return []
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching departments: {str(e)}")

@app.get("/api/v1/departments/{department_name}", response_model=DepartmentInfo)
async def get_department_info(department_name: str):
    """Get detailed information about a specific department"""
    try:
        # This would ideally come from a database or configuration
        # For now, return basic structure
        return {
            "name": department_name,
            "description": f"Information about {department_name}",
            "typical_careers": [],
            "required_skills": [],
            "job_market_outlook": "Moderate demand",
            "salary_range": {"entry": {"min": 30000, "max": 80000}, "mid": {"min": 100000, "max": 250000}},
            "micro_certifications": []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching department info: {str(e)}")

@app.get("/api/v1/programs/search")
async def search_programs(
    query: str = Query(..., description="Search query"),
    limit: int = Query(20, ge=1, le=100)
):
    """Search for programs by name or keyword"""
    try:
        rec = get_recommender()
        if hasattr(rec, 'courses_df'):
            # Simple text search in program names
            mask = rec.courses_df['Programme'].str.contains(query, case=False, na=False)
            results = rec.courses_df[mask].head(limit)
            
            return {
                "query": query,
                "count": len(results),
                "programs": results[['Programme', 'Institution', 'Department']].to_dict('records')
            }
        return {"query": query, "count": 0, "programs": []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Search error: {str(e)}")

@app.get("/api/v1/stats")
async def get_statistics():
    """Get system statistics"""
    try:
        rec = get_recommender()
        stats = {
            "total_programs": len(rec.courses_df) if hasattr(rec, 'courses_df') else 0,
            "total_institutions": rec.courses_df['Institution'].nunique() if hasattr(rec, 'courses_df') else 0,
            "total_departments": rec.courses_df['Department'].nunique() if hasattr(rec, 'courses_df') else 0,
            "last_updated": datetime.now().isoformat()
        }
        return stats
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching stats: {str(e)}")

@app.get("/api/v1/grades")
async def get_grade_options():
    """Get available KCSE grade options"""
    return {
        "grades": ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "E"],
        "subjects": [
            "mean_grade", "mathematics", "english", "kiswahili",
            "biology", "chemistry", "physics", "geography",
            "history", "cre", "ire", "business", "agriculture", "home_science"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting AI Career Roadmap API...")
    print("⏳ Pre-loading recommendation models (this may take 1-2 minutes on first run)...")
    try:
        get_recommender()
        print("✅ Recommendation models loaded successfully.")
    except Exception as e:
        print(f"⚠️ Warning: Model pre-loading failed: {e}")
        print("The API will try to load models on the first request.")
        
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
