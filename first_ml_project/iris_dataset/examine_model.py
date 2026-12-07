from sklearn.metrics import confusion_matrix, classification_report, accuracy_score
from sklearn.model_selection import cross_val_score
import numpy as np

def check_models(check_what, X_train, y_train, X_test, y_test, models={}, results={}):
    if check_what.lower() == "mistakes":
        for name, model in models.items():
            model.fit(X_train, y_train)
            predictions = model.predict(X_test)
            print(name)
            print("Confusion matrix:")
            print("=" * 20)
            print(confusion_matrix(y_test, predictions, labels=model.classes_))
            print("\nClassification report:")
            print(classification_report(y_test, predictions, zero_division=0))

            #show individual mistakes
            mistakes = X_test.loc[predictions != y_test].copy()
            mistakes['actual'] = y_test.loc[mistakes.index]
            mistakes['predicted'] = predictions[predictions != y_test]

            print("\nMistakes:")
            print(f"{mistakes}\n")

    elif check_what.lower() == "cv":
        for name, model in models.items():
            scores = cross_val_score(model, X_train, y_train, cv=5, scoring='accuracy')
            results[name] = scores
            print(f"\n{name}")
            print(f"Fold scores: {scores}")
            print(f"Mean CV score: {round(np.mean(scores) * 100, 3)}%")
            print(f"Standard deviation: {round(np.std(scores) * 100, 3)}%")

    elif check_what.lower() =="accuracy":
        for name, model in models.items():
            model.fit(X_train, y_train)
            predictions = model.predict(X_test)
            accuracy = accuracy_score(y_test, predictions)
            print(f"{name}: {round(accuracy * 100, 3)}%")