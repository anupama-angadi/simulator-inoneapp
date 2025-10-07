import React, { useState } from "react";

// ✅ Reusable class editor
function ClassEditor({ classDefs, setClassDefs }) {
  const handleClassDefChange = (idx, field, value) => {
    const newDefs = [...classDefs];
    newDefs[idx][field] = value;
    setClassDefs(newDefs);
  };

  return (
    <div>
      {classDefs.map((cd, idx) => (
        <div
          key={idx}
          style={{
            marginBottom: "16px",
            border: "1px solid #ccc",
            padding: "8px",
            borderRadius: "8px",
          }}
        >
          <label>Class/Interface Name: </label>
          <input
            value={cd.name}
            onChange={(e) => handleClassDefChange(idx, "name", e.target.value)}
          />
          <br />
          <label>Method Name: </label>
          <input
            value={cd.method}
            onChange={(e) => handleClassDefChange(idx, "method", e.target.value)}
          />
          <br />
          <label>Method Body: </label>
          <input
            value={cd.body || ""}
            onChange={(e) => handleClassDefChange(idx, "body", e.target.value)}
            style={{ width: "80%" }}
          />
          <br />
          {cd.extends && <div>Extends: {cd.extends}</div>}
          {cd.implements && <div>Implements: {cd.implements}</div>}
          {cd.interface && (
            <label>
              <input
                type="checkbox"
                checked={cd.interface}
                onChange={(e) =>
                  handleClassDefChange(idx, "interface", e.target.checked)
                }
              />
              Interface
            </label>
          )}
          {cd.finalClass !== undefined && (
            <label>
              <input
                type="checkbox"
                checked={cd.finalClass || false}
                onChange={(e) =>
                  handleClassDefChange(idx, "finalClass", e.target.checked)
                }
              />
              Final Class
            </label>
          )}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("Hybrid");
  const [step, setStep] = useState(1);
  const [generatedCode, setGeneratedCode] = useState("");
  const [output, setOutput] = useState("");

  // ✅ Predefined simulators
  const simulators = {
    Hybrid: [
      { name: "BaseClass", method: "baseMethod()", body: 'System.out.println("Base");' },
      { name: "Child1", method: "method1()", body: 'System.out.println("Child1");', extends: "BaseClass" },
      { name: "Child2", method: "method2()", body: 'System.out.println("Child2");', extends: "BaseClass" },
    ],

    Hierarchical: [
      { name: "Parent", method: "parentMethod()", body: 'System.out.println("Parent");' },
      { name: "Child1", method: "child1Method()", body: 'System.out.println("Child1");', extends: "Parent" },
      { name: "Child2", method: "child2Method()", body: 'System.out.println("Child2");', extends: "Parent" },
    ],

    MultipleInheritance: [
      { name: "InterfaceA", method: "displayA()", body: 'System.out.println("Display from Interface A");', interface: true },
      { name: "InterfaceB", method: "displayB()", body: 'System.out.println("Display from Interface B");', interface: true },
      { name: "Demo", method: "show()", body: 'System.out.println("Class implementing multiple interfaces");', implements: "InterfaceA, InterfaceB" },
    ],

    Super: [
      { name: "Parent", method: "display()", body: 'System.out.println("Parent display method");', variable: "int number = 100;" },
      { name: "Child", method: "display()", body: 'System.out.println("Child display method");', variable: "int number = 200;", extends: "Parent" },
    ],

    Final: [
      { name: "Parent", method: "finalMethod()", body: 'System.out.println("This is a final method in Parent");', variable: "final int number = 100;" },
      { name: "Child", method: "childMethod()", body: 'System.out.println("Child method");', variable: "int number = 200;", extends: "Parent" },
      { name: "FinalClass", method: "display()", body: 'System.out.println("This is a final class, cannot be extended");', finalClass: true },
    ],

    Overriding: [
      { name: "Parent", method: "display()", body: 'System.out.println("Display from Parent class");' },
      { name: "Child", method: "display()", body: 'System.out.println("Display from Child class");', extends: "Parent" },
    ],
  };

  const [classDefs, setClassDefs] = useState(simulators[tab]);

  // ✅ Change tab
  const handleTabChange = (newTab) => {
    setTab(newTab);
    setClassDefs(simulators[newTab]);
    setGeneratedCode("");
    setOutput("");
    setStep(1);
  };

  // ✅ Execute simulator
  const handleExecute = () => {
    const classLines = classDefs.map((cd) => {
      const ext = cd.extends ? ` extends ${cd.extends}` : "";
      const impl = cd.implements ? ` implements ${cd.implements}` : "";
      const finalClass = cd.finalClass ? "final " : "";
      const varLine = cd.variable ? `    ${cd.variable}\n` : "";
      const header = cd.interface
        ? `interface ${cd.name}`
        : `${finalClass}class ${cd.name}${ext}${impl}`;
      const methodBody = cd.interface
        ? `    void ${cd.method};`
        : `    void ${cd.method} {\n        ${cd.body}\n    }`;
      return `${header} {\n${varLine}${methodBody}\n}`;
    });

    let mainLines = [];
    let outLines = [];

    switch (tab) {
      case "Hybrid":
        mainLines = [
          "public class TestHybrid {",
          "    public static void main(String[] args) {",
          "        Child2 obj = new Child2();",
          "        obj.baseMethod();",
          "        obj.method1();",
          "        obj.method2();",
          "    }",
          "}",
        ];
        outLines = ["Base", "Child1", "Child2"];
        break;

      case "Hierarchical":
        mainLines = [
          "public class TestHierarchical {",
          "    public static void main(String[] args) {",
          "        Child1 obj1 = new Child1();",
          "        obj1.parentMethod();",
          "        obj1.child1Method();",
          "        Child2 obj2 = new Child2();",
          "        obj2.parentMethod();",
          "        obj2.child2Method();",
          "    }",
          "}",
        ];
        outLines = ["Parent", "Child1", "Parent", "Child2"];
        break;

      case "MultipleInheritance":
        mainLines = [
          "public class TestMultipleInheritance {",
          "    public static void main(String[] args) {",
          "        Demo obj = new Demo();",
          "        obj.displayA();",
          "        obj.displayB();",
          "        obj.show();",
          "    }",
          "}",
        ];
        outLines = [
          "Display from Interface A",
          "Display from Interface B",
          "Class implementing multiple interfaces",
        ];
        break;

      case "Super":
        mainLines = [
          "public class TestSuper {",
          "    public static void main(String[] args) {",
          "        Child obj = new Child();",
          "        obj.show();",
          "    }",
          "}",
        ];
        outLines = [
          "Parent number: 100",
          "Child number: 200",
          "Parent display method",
          "Child display method",
        ];
        break;

      case "Final":
        mainLines = [
          "public class TestFinal {",
          "    public static void main(String[] args) {",
          "        Child obj = new Child();",
          "        System.out.println(\"Access final variable: \" + obj.number);",
          "        obj.finalMethod();",
          "        obj.childMethod();",
          "        FinalClass finalObj = new FinalClass();",
          "        finalObj.display();",
          "    }",
          "}",
        ];
        outLines = [
          "Access final variable: 200",
          "This is a final method in Parent",
          "Child method",
          "This is a final class, cannot be extended",
        ];
        break;

      case "Overriding":
        mainLines = [
          "public class TestOverriding {",
          "    public static void main(String[] args) {",
          "        Parent obj1 = new Parent();",
          "        obj1.display();",
          "        Child obj2 = new Child();",
          "        obj2.display();",
          "        Parent ref = new Child();",
          "        ref.display();",
          "    }",
          "}",
        ];
        outLines = [
          "Display from Parent class",
          "Display from Child class",
          "Display from Child class (runtime polymorphism)",
        ];
        break;

      default:
        break;
    }

    setGeneratedCode(classLines.join("\n\n") + "\n\n" + mainLines.join("\n"));
    setOutput(outLines.join("\n"));
    setStep(3);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Java Virtual Lab</h1>

      {/* Navigation Tabs */}
      <div style={{ marginBottom: "20px" }}>
        {[
          "Hybrid",
          "Hierarchical",
          "MultipleInheritance",
          "Super",
          "Final",
          "Overriding",
        ].map((t) => (
          <button
            key={t}
            onClick={() => handleTabChange(t)}
            style={{
              marginRight: "10px",
              padding: "8px 16px",
              fontWeight: tab === t ? "bold" : "normal",
              backgroundColor: tab === t ? "#007bff" : "#eee",
              color: tab === t ? "white" : "black",
              borderRadius: "6px",
              border: "none",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Step 1: Editing */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Step 1: Edit Class Definitions ({tab})
          </h2>
          <ClassEditor classDefs={classDefs} setClassDefs={setClassDefs} />
          <button
            onClick={handleExecute}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              borderRadius: "8px",
              fontWeight: "bold",
              border: "none",
            }}
          >
            Execute ▶
          </button>
        </div>
      )}

      {/* Step 3: Generated Code + Output */}
      {step === 3 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Generated Java Program
          </h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
              maxHeight: "400px",
            }}
          >
            {generatedCode}
          </div>

          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Output</h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
              maxHeight: "200px",
            }}
          >
            {output}
          </div>

          <button
            onClick={() => setStep(1)}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
            }}
          >
            ← Previous
          </button>
        </div>
      )}
    </div>
  );
}
