---
title: "What Is an IFC File, and How Do You Open One?"
description: "IFC carries building models between programs from different companies. Learn what is inside the file, how to open it and what to check after."
topic: bim-software
pubDate: 2026-12-30T00:10:24Z
guide: true
image:
  src: ../../../assets/illustrations/articles/what-is-an-ifc-file.webp
  alt: "An IFC file carries a room from one program to another, and one window is missing on arrival"
sources:
  - title: "Library of Congress: Industry Foundation Classes (IFC), clear text format description"
    url: https://www.loc.gov/preservation/digital/formats/fdd/fdd000447.shtml
  - title: "IfcOpenShell documentation: Hello, world (reading an IFC model)"
    url: https://docs.ifcopenshell.org/ifcopenshell-python/hello_world.html
  - title: "IFC2x3 specification, copy at Lawrence Berkeley National Laboratory: IfcWall"
    url: https://iaiweb.lbl.gov/Resources/IFC_Releases/R2x3_final/ifcsharedbldgelements/lexical/ifcwall.htm
  - title: "Graphisoft help: IFC Model View Definitions"
    url: https://help.graphisoft.com/AC/29/INT/_AC29_Help/121_IFC/121_IFC-47.htm
  - title: "Autodesk Revit help: about linking to IFC files"
    url: https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Model/files/GUID-BAA2ED9C-5107-4F21-ABE1-1ACF609AEEE3.htm
  - title: "Noardo and others: IFC software support, the GeoBIM benchmark 2019, Part I"
    url: https://arxiv.org/pdf/2007.10951
  - title: "NIST: IFC File Analyzer"
    url: https://www.nist.gov/services-resources/software/ifc-file-analyzer
  - title: "BIMvision: free IFC model viewer"
    url: https://bimvision.eu/
keyPoints:
  - "IFC is an open format that carries building objects and their data, not only shapes."
  - "A free viewer can show an IFC file, but editing it well needs more care."
  - "Programs do not all read and write IFC the same way, so check what arrived."
faq:
  - q: "Can I open an IFC file without buying BIM software?"
    a: "Yes. Free viewers exist. BIMvision, for example, says it is free for personal and commercial use and shows IFC 2x3 and IFC 4.0 models."
  - q: "Can I open an IFC file in a text editor?"
    a: "A plain .ifc file is text, so an editor can show it. It is a long list of numbered lines that point to one another, which is hard to follow without a viewer."
  - q: "Is IFC the same as a Revit file?"
    a: "No. IFC is an open exchange format that many programs can read and write. A Revit file is the native format of one program."
  - q: "What is the difference between .ifc, .ifcxml and .ifczip?"
    a: "The .ifc file is plain text. The .ifcxml file holds the same kind of data as XML. The .ifczip file is either of them compressed with ZIP."
---

An architect emails you a file that ends in **.ifc**. Your computer does not know what to do with it, and you do not own the program that made the building inside.

That is the situation the format was made for. IFC, short for **Industry Foundation Classes**, is an open format for passing information about a building from one program to another. To look at it, use an IFC viewer. To design around it, link or import it into your own modeling program, then check that everything arrived.

## A list of objects, not a drawing

A drawing stores lines. An IFC file stores things: this is a wall, this is a door, this wall is on the second floor. Engineers call this a building information model, or **BIM**.

According to the Library of Congress, which keeps a description of the format for digital preservation, an IFC file may hold 3D and 2D shapes, properties of components, quantities, materials, costs and schedule details. A particular file holds only what somebody put in and exported.

A wall shows how this works. In the specification, an object called IfcWall can carry an identifier and a name, a position and a shape. It can be linked to a building storey, to sets of properties and to openings cut into it. A wall does not have to carry any load to count as a wall.

The format is developed by an organization called buildingSMART and published as the international standard ISO 16739. Anyone can read the rules, so any software maker can support it.

## What you see if you open it as text

The ordinary .ifc file is plain text. It follows the same file encoding as STEP, the exchange format of mechanical design covered in [STEP vs STL](/engineering-software/step-vs-stl-files/). The documentation of IfcOpenShell, an open source toolkit, shows a wall written like this:

```
#1=IfcWall('0EI0MSHbX9gg8Fxwar7lL8',$,$,$,$,$,$,$,$)
```

Read it from the left. **#1** is the number of this line inside the file. **IfcWall** says what kind of thing it is. The long code in quotes is the **GlobalId**, an identifier meant to stay unique to that object. Each **$** is a field left blank.

A real model is a long series of such lines, pointing to each other by number. You can scroll through it, but you will not picture the building.

Two variations exist. An **.ifcxml** file writes the data as XML, and an **.ifczip** file is a compressed version of either one.

## How to open an IFC file

Choose by what you need to do.

| You want to | Use | Example |
| --- | --- | --- |
| Look around, click on objects, read properties | An IFC viewer | BIMvision, which is free |
| Design your own part around it | Linking in a modeling program | Link IFC in Autodesk Revit |
| Count or check what is inside | An analysis tool or a script | NIST IFC File Analyzer, IfcOpenShell |

A linked file in Revit is read-only. You can snap and dimension to it, but not change it. When the author sends a new version and you reload, Revit matches elements by their IFC identifiers and adds, updates or deletes them.

That suits most teamwork. The structural engineer needs to see the architect's walls, not to move them. It is also the starting point for [finding clashes between a duct and a beam](/engineering-software/what-is-bim-clash-detection/).

## Why the same building can arrive different

Every modeling program has its own way of describing a wall. Exporting means translating into IFC, and importing means translating again.

IFC is also very large, so programs usually support selected parts of it, called **Model View Definitions** or MVDs. Each one is a subset for a purpose. Three names appear often in export menus:

- **IFC2x3 Coordination View:** shares models between architecture, structure and building services.
- **IFC4 Reference View:** for one-way reference. Requests to change a shape go back to the original author.
- **IFC4 Design Transfer View:** allows some editing by the receiver. Graphisoft's help warns that it is not meant for sending a model back and forth.

The version matters too. You will meet IFC2x3, IFC4 and IFC4.3, and a program that reads one does not necessarily read another. Ask what the receiver can open before you export.

## What a large test found

The GeoBIM benchmark, run in 2019, asked volunteers to push the same IFC test models through many programs. The researchers tested 31 software packages and reported inconsistent results, with few common patterns.

One test was simple in principle: import a building and export it again. With one IFC2x3 building, only two tools left the number of items of every type unchanged. Some exports lost walls, doors or windows. A few were nearly or completely empty.

File size moved as well. The original file was 27 MB. Some exports shrank to 24 MB and others grew to 94 MB:

- **94 ÷ 27 = about 3.5 times larger**
- **(27 − 24) ÷ 27 = about 11% smaller**

A change in size alone does not prove an error. It does show that the file was rewritten, not simply copied.

The results have limits. The tests date from 2019, export settings matter, and the authors note that some volunteers may have lacked experience. Treat the study as a reason to check, not as a verdict on any product today.

## Five checks before you trust a file

1. **Look at it from all sides.** Missing roofs, windows or stairs often show at a glance.
2. **Count the objects.** Ask the sender for the number of walls and doors, then count yours.
3. **Check levels and position.** Are the floors separate, and does the model sit where yours does?
4. **Click on a few elements.** Confirm that materials and properties came across.
5. **Test editing early.** A shape may look right but have lost the rules that made it easy to change, the kind of rules described in [how parametric CAD works](/engineering-software/how-parametric-cad-works/).

Here is an example with made-up numbers. The sender lists 120 walls and you find 112. Eight are missing, which is 8 ÷ 120, or about 6.7%. Find out which ones before you build on the model.

A count can also mislead. A program may split one wall into several pieces, or change the type it uses for it. Matching GlobalIds tells you more than matching totals.

The NIST IFC File Analyzer helps here. It turns a file into a spreadsheet with a sheet for each type of item and a row for each one, and it can compare several files. It runs on Windows. With a little Python, IfcOpenShell can count walls too:

```
import ifcopenshell
model = ifcopenshell.open('model.ifc')
print(len(model.by_type('IfcWall')))
```

## When IFC is the wrong choice

If your whole team uses the same program and needs to keep editing the same model, share the native files. IFC is for crossing from one tool to another, for reference, coordination and records that should stay readable without one vendor's program.

For a handover that matters, agree in writing on the version, the view and the information each object must carry. Then send a small sample first and open it on the other side.
