import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder

# making objects
encoder = LabelEncoder()

# generating dataframe from csv
credit_df = pd.read_csv("dataset/corporate_rating.csv")
source_df = credit_df.copy()

# dropping irrelevant columns for traing
credit_df = credit_df.drop(["Name", "Symbol", "Rating Agency Name", "Date"], axis=1)
credit_df["Rating"] = encoder.fit_transform(credit_df["Rating"])

print(credit_df.head(2))
print(credit_df.info())