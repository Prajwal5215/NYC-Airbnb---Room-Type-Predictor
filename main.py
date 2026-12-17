from fastapi import FastAPI
import pandas as pd
from pydantic import BaseModel, Field
import joblib

from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

model=joblib.load("Model_Pipeline_small.joblib")


COLUMNS=["latitude", "longitude", "price", "minimum_nights", "number_of_reviews", "reviews_per_month", 
         "calculated_host_listings_count", "availability_365", "neighbourhood_group", "neighbourhood"]

#tells backend to allow requests from (frontend)any origin, which is useful for development and testing purposes.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


#Pydantic model - input validation
class Features(BaseModel):
    latitude: float = Field(..., ge=-90, le=90, description="Latitude coordinate")
    longitude: float = Field(..., ge=-180, le=180, description="Longitude coordinate")
    price: float = Field(..., gt=0, description="Price per night, must be positive")
    minimum_nights: int = Field(..., ge=1, le=365, description="Minimum nights required for booking")
    number_of_reviews: int = Field(..., ge=0, description="Total number of reviews")
    reviews_per_month: float = Field(..., ge=0, description="Average reviews per month")
    calculated_host_listings_count: int = Field(..., ge=0, description="Number of listings by this host")
    availability_365: int = Field(..., ge=0, le=365, description="Days available out of 365")
    neighbourhood_group: str = Field(..., min_length=1, description="Borough or neighbourhood group")
    neighbourhood: str = Field(..., min_length=1, description="Specific neighbourhood name")

#1.IF these input fetures are valid then only this next step happen (transform features into rows) then prediction

@app.get("/")
def hi_route():
    return {"message":"route created"}

#the data form users is recieved form users is in object(dictionary, json) format 
# and so we have to convert it into rows first so that our model can predict it 

@app.post("/predict")
def predict(features:Features):
    row = pd.DataFrame([features.dict()],columns=COLUMNS)
    #now the feaures came but we have to validate them using pydantic model and then concerted to rows the we can use them for prediction
    #columns=COLUMNS extra validation incase if the columns name might have mismatches
    #Now to make predictions we have to import the pipeline, model and then use it to predict the values for the given features
    #imported the pipeline model=joblib.load("Model_Pipeline.pkl")
    #now make predictions using the model

    prediction=model.predict(row)
    
    #this is the model which is mentioned in model as best_pipeline:==    best_pipeline=Pipeline(steps=[("preprocessor",preprocessor),('classifier',RandomForestClassifier(class_weight="balanced"))])
#ydo we find best hyp param after best model
    
    #here inthat features.dict() we have to pass it as a list or else pandas will take it as shape like ex:longitude:90 it considers as 90 col where it is an value for an column so, pass as a list
    
    probability=model.predict_proba(row) #gives the probability of each class for the given input features
    
    return {
        "prediction_room_type": prediction[0], #here a serializer is comming insted of passing a list well get an element
        "probability": probability.tolist()[0] #convert to list for json serialization
    }
    #return the prediction whose probabity is highest and the probability of each class for the given input features