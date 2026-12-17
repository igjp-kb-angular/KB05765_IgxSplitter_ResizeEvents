import { Component } from "@angular/core";
import { SplitterType } from "igniteui-angular";

@Component({
    selector: "app-splitter-styling-sample",
    styleUrls: ["splitter-styling-sample.component.scss"],
    templateUrl: "splitter-styling-sample.component.html"
})
export class SplitterStylingSampleComponent {
    public type = SplitterType.Horizontal;

    resizeEnd(args){
      console.log("リサイズが完了しました");
    }

    resizeStart(args){
      console.log("リサイズが開始しました");
    }

    resizing(args){
      console.log("サイズを変更中です");
    }

}
