import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxSplitterComponent, IgxSplitterPaneComponent } from '@infragistics/igniteui-angular/splitter';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxSplitterComponent, IgxSplitterPaneComponent],
})
export class Home {
  protected resizeEnd(args: unknown) {
    console.log('リサイズが完了しました', args);
  }

  protected resizeStart(args: unknown) {
    console.log('リサイズが開始しました', args);
  }

  protected resizing(args: unknown) {
    console.log('サイズを変更中です', args);
  }
}
